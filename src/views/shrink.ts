/** Phone photos are often larger than the website accepts, so big ones are made smaller before they are sent. */
export async function shrinkPhoto(input: HTMLInputElement, edge: number): Promise<File | undefined> {
  const file = input.files?.[0];
  if (!file || !file.type.startsWith("image/") || file.size < 1.5 * 1024 * 1024) return file;
  try {
    const photo = await createImageBitmap(file), scale = Math.min(1, edge / Math.max(photo.width, photo.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(photo.width * scale);
    canvas.height = Math.round(photo.height * scale);
    const g = canvas.getContext("2d")!;
    // A see-through picture would otherwise turn black.
    g.fillStyle = "#fff";
    g.fillRect(0, 0, canvas.width, canvas.height);
    g.imageSmoothingQuality = "high";
    g.drawImage(photo, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.86));
    // Another file may have been chosen in the meantime.
    if (!blob || blob.size >= file.size || input.files?.[0] !== file) return input.files?.[0];
    const list = new DataTransfer();
    list.items.add(new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }));
    input.files = list.files;
    return list.files[0];
  } catch { return file; }
}
