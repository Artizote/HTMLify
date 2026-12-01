import { NextResponse } from "next/server";

import { APICall } from "@/lib/fetch/api";

export const serveTmpFile = async (fileID: string) => {
  const { response, error } = await APICall(`/v1/tmpfiles/${fileID}/content`);

  if (error || !response) {
    return NextResponse.next();
  }

  return response;
};
