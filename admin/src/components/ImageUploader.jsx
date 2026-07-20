import { useRef } from 'react';
import { MdCloudUpload, MdClose } from 'react-icons/md';

export default function ImageUploader({ multiple = false, previews = [], onFilesSelected, onRemoveExisting }) {
  const inputRef = useRef();

  const handleChange = (e) => {
    const files = Array.from(e.target.files || []);
    onFilesSelected(files);
  };

  return (
    <div>
      <div
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-black/15 rounded-xl p-8 text-center cursor-pointer hover:border-gold transition-colors"
      >
        <MdCloudUpload className="text-3xl mx-auto mb-2 text-charcoal/40" />
        <p className="text-sm text-charcoal/60">Click to upload {multiple ? 'images' : 'an image'}</p>
        <input ref={inputRef} type="file" accept="image/*" multiple={multiple} hidden onChange={handleChange} />
      </div>

      {previews.length > 0 && (
        <div className="flex flex-wrap gap-3 mt-4">
          {previews.map((p, i) => (
            <div key={p.publicId || p.url || i} className="relative w-20 h-20 rounded-lg overflow-hidden group">
              <img src={p.url} alt="" className="w-full h-full object-cover" />
              {onRemoveExisting && p.publicId && (
                <button
                  type="button"
                  onClick={() => onRemoveExisting(p.publicId)}
                  className="absolute top-1 right-1 bg-black/60 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100"
                >
                  <MdClose />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
