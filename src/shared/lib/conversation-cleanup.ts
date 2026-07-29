import { db } from './db';

type TransactionClient = Parameters<Parameters<typeof db.$transaction>[0]>[0];

/**
 * Cleans up orphaned conversations (where the other participant no longer exists)
 * and removes the user's messages from shared conversations.
 * Uses a cursor-based approach to handle any number of conversations.
 */
export async function cleanupUserConversations(
  tx: TransactionClient,
  userId: string,
): Promise<void> {
  const CONVERSATION_BATCH_SIZE = 200;

  let cursor: string | undefined;
  let hasMore = true;

  while (hasMore) {
    const conversations = await tx.conversation.findMany({
      where: { OR: [{ participant1: userId }, { participant2: userId }] },
      select: { id: true, participant1: true, participant2: true },
      take: CONVERSATION_BATCH_SIZE,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      orderBy: { id: 'asc' },
    });

    if (conversations.length === 0) {
      hasMore = false;
      break;
    }

    cursor = conversations[conversations.length - 1]!.id;
    if (conversations.length < CONVERSATION_BATCH_SIZE) {
      hasMore = false;
    }

    const otherUserIds = conversations.map((conv) =>
      conv.participant1 === userId ? conv.participant2 : conv.participant1
    );
    const existingUsers = otherUserIds.length > 0
      ? await tx.user.findMany({ where: { id: { in: otherUserIds } }, select: { id: true } })
      : [];
    const existingIds = new Set(existingUsers.map((u) => u.id));

    const orphanConvIds: string[] = [];
    const sharedConvIds: string[] = [];
    for (const conv of conversations) {
      const otherUserId = conv.participant1 === userId ? conv.participant2 : conv.participant1;
      if (!existingIds.has(otherUserId)) {
        orphanConvIds.push(conv.id);
      } else {
        sharedConvIds.push(conv.id);
      }
    }

    if (orphanConvIds.length > 0) {
      await tx.message.deleteMany({ where: { conversationId: { in: orphanConvIds } } });
      await tx.callSession.deleteMany({ where: { conversationId: { in: orphanConvIds } } });
      await tx.conversation.deleteMany({ where: { id: { in: orphanConvIds } } });
    }
    if (sharedConvIds.length > 0) {
      await tx.message.deleteMany({ where: { conversationId: { in: sharedConvIds }, senderId: userId } });
      await tx.callSession.deleteMany({ where: { conversationId: { in: sharedConvIds }, OR: [{ callerId: userId }, { calleeId: userId }] } });
    }
  }
}
