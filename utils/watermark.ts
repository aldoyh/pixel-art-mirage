export const applyWatermark = (baseImage: string, watermarkImage: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return reject(new Error('Could not get canvas context'));
      }
  
      const base = new Image();
      base.crossOrigin = 'anonymous';
      base.onload = () => {
        canvas.width = base.width;
        canvas.height = base.height;
  
        ctx.drawImage(base, 0, 0);
  
        const watermark = new Image();
        watermark.crossOrigin = 'anonymous';
        watermark.onload = () => {
          const watermarkSize = Math.min(base.width, base.height) * 0.15;
          const margin = watermarkSize * 0.2;
          
          ctx.globalAlpha = 0.8;
          ctx.drawImage(
            watermark,
            canvas.width - watermarkSize - margin,
            canvas.height - watermarkSize - margin,
            watermarkSize,
            watermarkSize
          );
          ctx.globalAlpha = 1.0;
  
          resolve(canvas.toDataURL('image/jpeg'));
        };
        watermark.onerror = reject;
        watermark.src = watermarkImage;
      };
      base.onerror = reject;
      base.src = baseImage;
    });
  };
