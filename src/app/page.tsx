import { BookmarksPage } from '@/components/templates/BookmarksPage/BookmarksPage';
import { BookmarkProvider } from '@/context/BookmarkContext';

export default function Home() {
  return (
    <BookmarkProvider>
      <BookmarksPage />
    </BookmarkProvider>
  );
}
