/**
 * A real, scannable QR code drawn as one SVG path. The encoder is in qr.ts.
 * If the text is too long to encode, this draws a clearly labeled placeholder
 * with the URL printed in it: never a pattern that only looks like a code.
 */
import { displayUrl } from '../data/utm';
import { encodeQr, qrPath, type QrLevel } from './qr';
import s from './print.module.css';

export interface QrCodeProps {
  /** The full URL to encode, including its UTM tags. */
  value: string;
  /** Error correction. M suits print; use Q where the code may get scuffed. */
  level?: QrLevel;
  /** Dark module color. Keep it dark: scanners need contrast with the light ground. */
  color?: string;
  background?: string;
  /** Light modules around the code. The standard asks for four. */
  quiet?: number;
  className?: string;
}

export function QrCode({ value, level = 'M', color = '#173f3d', background = '#ffffff', quiet = 4, className }: QrCodeProps) {
  let code;
  try {
    code = encodeQr(value, level);
  } catch (error) {
    return (
      <div className={`${s.qrPlaceholder} ${className ?? ''}`} role="img" aria-label="QR code placeholder">
        <strong>QR placeholder</strong>
        <span>{error instanceof Error ? error.message : 'This URL could not be encoded.'}</span>
        <code>{value}</code>
      </div>
    );
  }
  const size = code.size + quiet * 2;
  return (
    <svg className={className} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`QR code for ${displayUrl(value)}`} shapeRendering="crispEdges" data-qr-version={code.version} data-qr-level={code.level}>
      <rect width={size} height={size} fill={background} />
      <path d={qrPath(code.modules, quiet)} fill={color} />
    </svg>
  );
}
