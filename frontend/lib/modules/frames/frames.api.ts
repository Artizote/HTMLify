import { APICall } from "@/lib/fetch/api";
import { FramesFeedResponse } from "@/lib/modules/frames/frames.types";

const getFramesFeed = async (n: number) => {
  const { response, error } = await APICall(`/internal/frames/feed?n=${n}`);
  if (error || !response) {
    return [];
  }
  return (await response.json()) as Promise<FramesFeedResponse[]>;
};

export { getFramesFeed };
