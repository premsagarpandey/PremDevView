import { PhoneScreen } from './PhoneScreen';
import { formatDisplayUrl } from '../utils/urlValidation';
import type { ErrorType } from '../hooks/usePreview';
import './PhoneFrame.css';

interface PhoneFrameProps {
  dimensions: { width: number; height: number };
  isLandscape?: boolean;
  status: 'idle' | 'loading' | 'loaded' | 'error';
  currentUrl: string;
  errorType?: ErrorType | null;
  errorMessage?: string;
  iframeRef?: React.RefObject<HTMLIFrameElement | null>;
  onIframeLoad?: () => void;
  onIframeError?: () => void;
  onAddressBarClick?: () => void;
  onReload?: () => void;
  onHome?: () => void;
}

export function PhoneFrame({
  dimensions,
  isLandscape = false,
  status,
  currentUrl,
  errorType,
  errorMessage,
  iframeRef,
  onIframeLoad,
  onIframeError,
  onAddressBarClick,
  onReload,
  onHome,
}: PhoneFrameProps) {
  const displayUrl = formatDisplayUrl(currentUrl);

  return (
    <div
      className="phone-frame-container"
      style={{
        '--viewport-width': dimensions.width,
        '--viewport-height': dimensions.height,
      } as React.CSSProperties}
    >
      <div className={`phone-frame ${isLandscape ? 'landscape' : ''}`}>
        {/* Physical Camera & Sensor Notch */}
        <div className="phone-frame-camera"></div>

        {/* Screen Bezel & Display Viewport */}
        <div className="phone-frame-screen">
          <PhoneScreen
            status={status}
            currentUrl={currentUrl}
            errorType={errorType || null}
            errorMessage={errorMessage || ''}
            width={dimensions.width}
            height={dimensions.height}
            iframeRef={iframeRef || { current: null }}
            onLoad={onIframeLoad || (() => {})}
            onError={onIframeError || (() => {})}
            displayUrl={displayUrl}
            onAddressBarClick={onAddressBarClick}
            onReload={onReload}
            onHome={onHome}
          />
        </div>
      </div>
    </div>
  );
}
