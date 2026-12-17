const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_DATA_LENGTH = 500_000;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// Изображения уменьшаются в браузере, чтобы экономить место в localStorage.
export async function prepareTripPhoto(file) {
  if (!ALLOWED_TYPES.includes(file.type)) throw new Error('Выберите изображение в формате JPG, PNG или WebP.');
  if (file.size > MAX_FILE_BYTES) throw new Error('Размер изображения не должен превышать 10 МБ.');

  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error('Не удалось открыть изображение. Выберите другой файл.'));
    });
    if (!image.naturalWidth || !image.naturalHeight) throw new Error('Не удалось открыть изображение. Выберите другой файл.');

    for (const maxSide of [1400, 1000, 720]) {
      const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Браузер не смог обработать изображение.');
      // Прозрачные области PNG/WebP становятся белыми при сохранении в JPEG.
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      for (const quality of [0.82, 0.7, 0.55]) {
        const data = canvas.toDataURL('image/jpeg', quality);
        if (data.startsWith('data:image/jpeg;base64,') && data.length <= MAX_DATA_LENGTH) return data;
      }
    }
    throw new Error('Не удалось уменьшить изображение. Попробуйте другой файл.');
  } finally {
    URL.revokeObjectURL(url);
  }
}
