import { NextRequest } from "next/server";
import { ok, fail } from "@/server/api";
import { prisma } from "@/server/db";
import { createUniqueInviteCode } from "@/server/room-utils";
import { resolveRoomParticipantAccess } from "@/server/room-participant-session";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ roomId: string }> }
) {
  const { roomId } = await params;
  const room = await prisma.room.findUnique({
    where: { id: roomId },
    select: { id: true, createdByParticipantId: true },
  });
  if (!room) {
    return fail("room_not_found", "Room not found", 404);
  }

  const body = await request.json().catch(() => null);
  const access = await resolveRoomParticipantAccess({
    request,
    roomId,
    participantId: (body?.participantId as string | undefined) ?? null,
  });
  if ("error" in access) {
    return access.error;
  }
  const requester = access.participant;
  if (requester.role !== "ADMIN" && room.createdByParticipantId !== requester.id) {
    return fail("forbidden", "Only the room admin can reset the invite code", 403);
  }

  const inviteCode = await createUniqueInviteCode();
  await prisma.room.update({
    where: { id: roomId },
    data: { inviteCode },
  });

  return ok({ inviteCode });
}
