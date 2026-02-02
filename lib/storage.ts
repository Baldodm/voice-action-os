import { v4 as uuid } from "uuid";

export function getPresignedUploadUrl({
  filename,
}: {
  filename: string;
}): { objectKey: string; url: string } {
  const objectKey = `uploads/${uuid()}-${filename}`;
  const url = `https://storage.example.com/${objectKey}?signature=mock`;
  return { objectKey, url };
}

export async function deleteObject(objectKey: string) {
  console.info("[storage] delete", objectKey);
}
