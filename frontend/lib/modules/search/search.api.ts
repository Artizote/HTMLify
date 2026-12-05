import { APICall } from "@/lib/fetch/api";
import {
  SearchQuery,
  SearchResponse,
} from "@/lib/modules/search/search.schema";

async function searchFiles(data: SearchQuery) {
  const params = new URLSearchParams(
    {
      "q": data.query,
      "page": data.page.toString(),
      "page_size": data.page_size.toString(),
    }
  )
  const { response, error } = await APICall(`/v1/search?${params.toString()}`);
  if (error || !response) {
    return { data: null, error: error || "Failed to search files" };
  }
  return {
    data: (await response.json()) as SearchResponse,
    error: null,
  };
}

export { searchFiles };
