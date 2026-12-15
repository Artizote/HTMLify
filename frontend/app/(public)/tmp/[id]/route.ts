import { APICall } from "@/lib/fetch/api";


export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const { response, error } = await APICall(`/v1/tmpfiles/${id}/content`);

  if (error || !response) {
    // TODO: fix
    return;
  }

  return response;
}
