import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  CheckCircle2,
  FileText,
  Info,
  Loader2,
  MessageCircle,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  canShareFileNatively,
  isCloudUploadConfigured,
  uploadPrescriptionFile,
} from '../utils/prescriptionUpload';
import {
  getPrescriptionMessage,
  getPrescriptionWhatsAppUrl,
} from '../utils/whatsapp';
import { Reveal } from './Reveal';

const STEPS = [
  {
    num: '01',
    title: 'Share prescription',
    desc: 'Preview your prescription image or PDF here, then send it directly in our WhatsApp chat.',
  },
  {
    num: '02',
    title: 'Store verification',
    desc: 'Our team reviews your prescription. Prescription medicines undergo pharmacist verification before dispensing.',
  },
  {
    num: '03',
    title: 'Confirm availability & arrangement',
    desc: 'We confirm medicine availability, pricing, and collection or delivery arrangements with you.',
  },
];

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'application/pdf',
]);
const ALLOWED_EXTENSIONS = /\.(jpe?g|png|pdf)$/i;

export function PrescriptionSection() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [showManualFallback, setShowManualFallback] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSelectedFile = (selected: File | undefined) => {
    setError(null);
    setStatusMessage(null);
    setShowManualFallback(false);
    if (!selected) return;

    const hasValidType =
      ALLOWED_MIME_TYPES.has(selected.type.toLowerCase()) ||
      ALLOWED_EXTENSIONS.test(selected.name);

    if (!hasValidType) {
      setError('Unsupported file format. Please upload a JPG, JPEG, PNG, or PDF file.');
      return;
    }

    if (selected.size > MAX_FILE_BYTES) {
      setError('File exceeds the 10 MB limit. Please choose a smaller file.');
      return;
    }

    const isPdf =
      selected.type.toLowerCase() === 'application/pdf' ||
      /\.pdf$/i.test(selected.name);

    if (previewUrl) URL.revokeObjectURL(previewUrl);

    setFile(selected);
    if (!isPdf) {
      setPreviewUrl(URL.createObjectURL(selected));
    } else {
      setPreviewUrl(null);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleSelectedFile(e.target.files?.[0]);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleSelectedFile(e.dataTransfer.files?.[0]);
  };

  const handleRemove = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setError(null);
    setStatusMessage(null);
    setShowManualFallback(false);
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleSendPrescription = async () => {
    setError(null);
    setStatusMessage(null);
    setShowManualFallback(false);

    if (!file) {
      setError('Please upload your prescription (JPG, JPEG, PNG, or PDF) before sending.');
      return;
    }

    setIsSending(true);
    try {
      // 1. Mobile / supported browsers: native Web Share API with file attachment
      if (canShareFileNatively(file)) {
        await navigator.share({
          files: [file],
          title: 'Prescription — Shree Sawariya Medical Store',
          text: getPrescriptionMessage(),
        });
        setStatusMessage(
          'Prescription shared. Please complete sending it in WhatsApp.'
        );
        return;
      }

      // 2. Fallback when direct file sharing is unavailable: secure cloud upload + HTTPS link
      if (isCloudUploadConfigured()) {
        const { url } = await uploadPrescriptionFile(file);
        const whatsappUrl = getPrescriptionWhatsAppUrl(url);
        setStatusMessage(
          'Prescription uploaded securely. Opening WhatsApp with your prescription link...'
        );
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      // 3. Honest fallback if desktop browser lacks file share & no cloud endpoint is configured
      setError(
        'Direct file sharing is not supported in this browser, and cloud upload storage is not configured yet. Please open WhatsApp Web below and attach your prescription file manually.'
      );
      setShowManualFallback(true);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setStatusMessage('Sharing was cancelled. You can try again anytime.');
      } else {
        setError(
          err instanceof Error
            ? `${err.message} You can also open WhatsApp and attach your prescription manually.`
            : 'Unable to upload or share the prescription. Please attach it manually in WhatsApp.'
        );
        setShowManualFallback(true);
      }
    } finally {
      setIsSending(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <section
      id="prescription"
      className="border-b border-[#DEDAD1] bg-[#244B3D] py-20 text-[#FAF9F6] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Editorial Copy + 3-Step Process */}
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF9F6]/70">
                Prescription Desk
              </span>

              <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal leading-[1.05] tracking-[-0.025em] text-white">
                Your prescription.
                <br />
                <span className="italic text-[#FAF9F6]/90">One simple step.</span>
              </h2>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#FAF9F6]/80">
                Send us your prescription and let our team help you check
                medicine availability.
              </p>

              {/* Three-step process */}
              <div className="mt-10 divide-y divide-[#FAF9F6]/15 border-t border-b border-[#FAF9F6]/15">
                {STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="grid grid-cols-12 gap-4 py-5"
                  >
                    <span className="col-span-2 font-mono text-xs text-[#FAF9F6]/65 sm:col-span-1">
                      {step.num}
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="font-serif text-lg text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#FAF9F6]/75">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Honest Local Preview & WhatsApp Sharing Flow */}
            <div className="lg:col-span-6">
              <div className="border border-[#DEDAD1]/30 bg-[#FAF9F6] p-6 text-[#20201E] sm:p-8">
                <div className="flex items-center justify-between border-b border-[#DEDAD1] pb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#77746E]">
                    Local Prescription Preview
                  </span>
                  <span className="font-mono text-[11px] text-[#244B3D]">
                    Images &amp; PDF
                  </span>
                </div>

                <input
                  ref={inputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                  onChange={handleInputChange}
                  className="sr-only"
                  id="prescription-file-input"
                />

                {!file ? (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => inputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        inputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`mt-6 flex cursor-pointer flex-col items-center justify-center border border-dashed px-6 py-12 text-center transition-colors ${
                      isDragging
                        ? 'border-[#C9232B] bg-[#C9232B]/5'
                        : 'border-[#DEDAD1] bg-white hover:border-[#20201E]'
                    }`}
                  >
                    <Upload
                      className="h-6 w-6 text-[#244B3D]"
                      aria-hidden="true"
                    />
                    <p className="mt-4 font-serif text-xl text-[#20201E]">
                      Drop your prescription here, or browse files
                    </p>
                    <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#77746E]">
                      Supports JPG, JPEG, PNG, or PDF up to 10 MB. Tap to choose
                      from your phone gallery, camera, or files.
                    </p>
                    <span className="mt-6 inline-block border border-[#20201E] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#20201E] transition-colors hover:bg-[#20201E] hover:text-white">
                      Select Prescription File
                    </span>
                  </div>
                ) : (
                  <div className="mt-6 border border-[#DEDAD1] bg-white p-4 sm:p-5">
                    {previewUrl ? (
                      <div className="overflow-hidden border border-[#DEDAD1] bg-[#FAF9F6]">
                        <img
                          src={previewUrl}
                          alt="Selected prescription preview"
                          className="max-h-72 w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center gap-4 border border-[#DEDAD1] bg-[#FAF9F6] p-5">
                        <FileText
                          className="h-8 w-8 shrink-0 text-[#C9232B]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[#20201E]">
                            {file.name}
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-[#77746E]">
                            PDF Document · {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-[#20201E]">
                          {file.name}
                        </p>
                        <p className="font-mono text-[11px] text-[#77746E]">
                          {formatFileSize(file.size)} · Ready to attach on
                          WhatsApp
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => inputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 border border-[#DEDAD1] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#20201E] transition-colors hover:border-[#20201E]"
                        >
                          <RefreshCw className="h-3 w-3" aria-hidden="true" />
                          <span>Replace</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleRemove}
                          className="inline-flex items-center gap-1.5 border border-[#DEDAD1] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#C9232B] transition-colors hover:border-[#C9232B]"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {statusMessage && (
                  <p
                    role="status"
                    className="mt-3 flex items-start gap-2 border border-[#244B3D]/30 bg-[#244B3D]/5 px-4 py-2.5 text-xs text-[#244B3D]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </p>
                )}

                {error && (
                  <p
                    role="alert"
                    className="mt-3 border border-[#C9232B]/40 bg-[#C9232B]/5 px-4 py-2.5 text-xs text-[#C9232B]"
                  >
                    {error}
                  </p>
                )}

                {/* Honest Privacy & WhatsApp Attachment Notice */}
                <div className="mt-5 flex items-start gap-3 border-t border-[#DEDAD1] pt-5 text-xs leading-relaxed text-[#77746E]">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#244B3D]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-medium text-[#20201E]">
                      How Prescription Sending Works:
                    </strong>{' '}
                    On mobile, your prescription file is shared directly to
                    WhatsApp. When direct file sharing is unavailable, it is
                    uploaded securely to include a prescription link in your
                    WhatsApp message.
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleSendPrescription}
                  disabled={isSending}
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#C9232B] px-6 py-4 font-mono text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#a91c23] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Preparing Prescription...</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Prescription on WhatsApp</span>
                    </>
                  )}
                </button>

                {showManualFallback && (
                  <a
                    href={getPrescriptionWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-2 border border-[#20201E] bg-white px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#20201E] transition-colors hover:bg-[#20201E] hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open WhatsApp Web (Attach File Manually)</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
