import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";

import { isBookmarked, toggleBookmark } from "@/lib/storage";
import { Button } from "@/components/ui/button";

export function BookmarkButton({ id }: { id: string }) {
  const [marked, setMarked] = useState(false);

  useEffect(() => {
    setMarked(isBookmarked(id));
  }, [id]);

  return (
    <Button
      variant="outline"
      size="icon"
      className="h-10 w-10 shrink-0"
      aria-label={marked ? "Bỏ đánh dấu" : "Đánh dấu"}
      onClick={() => setMarked(toggleBookmark(id))}
    >
      {marked ? (
        <BookmarkCheck className="h-5 w-5 text-primary" />
      ) : (
        <Bookmark className="h-5 w-5" />
      )}
    </Button>
  );
}
