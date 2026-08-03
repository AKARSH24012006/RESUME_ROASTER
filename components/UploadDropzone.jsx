import { useCallback, useRef, useState } from 'react';

const MAX_SIZE_BYTES = 4 * 1024 * 1024; // 4MB

export default function UploadDropzone({ onFileSelected, disabled }) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState(null);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  const validateAndEmit = useCallback(
    (file) => {
      setError(null);
      if (!file) return;

      if (file.type !== 'application/pdf') {
        setError('Only PDF files are supported.');
        return;
      }
      if (file.size > MAX_SIZE_BYTES) {
        setError('Keep it under 4MB — trim the novel.');
        return;
      }

      setFileName(file.name);
      onFileSelected(file);
    },
    [onFileSelected]
  );

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const file = e.dataTransfer.files?.[0];
    validateAndEmit(file);
  };

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    validateAndEmit(file);
  };

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !disabled) inputRef.current?.click();
        }}
        className={[
          'flex flex-col items-center justify-center gap-3 text-center',
          'border-2 border-dashed rounded-2xl px-8 py-14 cursor-pointer transition-colors',
          disabled ? 'opacity-50 cursor-not-allowed border-charline' : '',
          isDragging ? 'border-ember bg-ember/5' : 'border-charline hover:border-ember/50',
        ].join(' ')}
      >
        <span className="text-4xl" aria-hidden="true">
          {fileName ? '📄' : '📤'}
        </span>

        {fileName ? (
          <p className="text-white font-medium">{fileName}</p>
        ) : (
          <>
            <p className="text-white font-medium">Drag &amp; drop your resume PDF</p>
            <p className="text-muted text-sm">or click to browse — max 4MB</p>
          </>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={handleChange}
          disabled={disabled}
        />
      </div>

      {error && <p className="mt-3 text-sm text-crimson text-center">{error}</p>}
    </div>
  );
}
