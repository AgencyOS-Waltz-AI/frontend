interface Tag {
  id: string | number;
  name: string;
}

interface TagObject {
  value: string;
  label: string;
}

export default function buildFetchTagsCallback(
  tags: Tag[] | undefined,
): () => Promise<TagObject[]> {
  return async () => {
    try {
      if (tags && tags.length > 0) {
        return tags.map<TagObject>((tag) => ({
          value: String(tag.id),
          label: tag.name,
        }));
      }
      return [];
    } catch (error) {
      console.error('Error processing tags:', error);
      return [];
    }
  };
}