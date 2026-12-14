/**
 * Centralized Photo Discovery & Separation Utility
 * -------------------------------------------------
 * Combines any images discovered inside /src/assets/** via Vite's
 * import.meta.glob() with public folder photos listed in birthdayConfig.js,
 * deduplicates by filename, and strictly separates:
 *   1. memoryPhotos       -> all regular photos except "special" and "final"
 *   2. giftTwoPhoto       -> only the image named "special"
 *   3. finalSurprisePhoto -> only the image named "final"
 */

const FINAL_NAME_REGEX = /^final$/i;
const SPECIAL_NAME_REGEX = /^special$/i;

const NEUTRAL_CAPTIONS = [
  'A Beautiful Memory',
  'A Special Moment',
  'Captured With Love',
];

function getBaseName(filePath) {
  const clean = filePath.split('?')[0].split('#')[0];
  const fileName = clean.substring(clean.lastIndexOf('/') + 1);
  const dotIdx = fileName.lastIndexOf('.');
  return dotIdx > 0 ? fileName.slice(0, dotIdx) : fileName;
}

function getFileName(filePath) {
  const clean = filePath.split('?')[0].split('#')[0];
  return clean.substring(clean.lastIndexOf('/') + 1);
}

export function isFinalPhotoPath(filePath) {
  if (!filePath) return false;
  return FINAL_NAME_REGEX.test(getBaseName(filePath));
}

export function isSpecialPhotoPath(filePath) {
  if (!filePath) return false;
  return SPECIAL_NAME_REGEX.test(getBaseName(filePath));
}

const srcAssetModules = import.meta.glob(
  '/src/assets/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

export function buildPhotoCollections(
  configuredPublicPhotos = [],
  configuredSpecialPhoto = '',
  configuredFinalPhoto = ''
) {
  const seenFileNames = new Set();
  const memoryPhotos = [];
  let giftTwoPhoto = configuredSpecialPhoto || '';
  let finalSurprisePhoto = configuredFinalPhoto || '';

  // Register special & final first so they never enter memoryPhotos
  if (giftTwoPhoto) {
    seenFileNames.add(getFileName(giftTwoPhoto).toLowerCase());
  }
  if (finalSurprisePhoto) {
    seenFileNames.add(getFileName(finalSurprisePhoto).toLowerCase());
  }

  // 1. Process configured public photos
  configuredPublicPhotos.forEach((item, index) => {
    if (!item || !item.src) return;
    const fileName = getFileName(item.src).toLowerCase();
    if (seenFileNames.has(fileName)) return;
    seenFileNames.add(fileName);

    if (isSpecialPhotoPath(item.src)) {
      if (!giftTwoPhoto) giftTwoPhoto = item.src;
      return;
    }

    if (isFinalPhotoPath(item.src)) {
      if (!finalSurprisePhoto) finalSurprisePhoto = item.src;
      return;
    }

    memoryPhotos.push({
      id: item.id || `mem-${index + 1}`,
      src: item.src,
      title: item.title || NEUTRAL_CAPTIONS[index % NEUTRAL_CAPTIONS.length],
      caption: item.caption || NEUTRAL_CAPTIONS[index % NEUTRAL_CAPTIONS.length],
    });
  });

  // 2. Merge any images discovered in /src/assets/** via import.meta.glob()
  Object.entries(srcAssetModules).forEach(([path, url], idx) => {
    const fileName = getFileName(path).toLowerCase();
    if (seenFileNames.has(fileName)) return;
    seenFileNames.add(fileName);

    if (isSpecialPhotoPath(path)) {
      if (!giftTwoPhoto) giftTwoPhoto = url;
      return;
    }

    if (isFinalPhotoPath(path)) {
      if (!finalSurprisePhoto) finalSurprisePhoto = url;
      return;
    }

    const totalIdx = memoryPhotos.length + idx;
    memoryPhotos.push({
      id: `src-mem-${fileName}`,
      src: url,
      title: NEUTRAL_CAPTIONS[totalIdx % NEUTRAL_CAPTIONS.length],
      caption: NEUTRAL_CAPTIONS[totalIdx % NEUTRAL_CAPTIONS.length],
    });
  });

  // Strictly guarantee neither special nor final appears in memoryPhotos
  const safeMemoryPhotos = memoryPhotos.filter(
    (photo) => !isFinalPhotoPath(photo.src) && !isSpecialPhotoPath(photo.src)
  );

  return {
    memoryPhotos: safeMemoryPhotos,
    giftTwoPhoto,
    finalSurprisePhoto,
  };
}
