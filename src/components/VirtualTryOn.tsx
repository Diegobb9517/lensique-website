import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize, Sliders } from 'lucide-react';

export default function VirtualTryOn({
  isOpen,
  onClose,
  product
}: {
  isOpen: boolean;
  onClose: () => void;
  product: any;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scale, setScale] = useState(1.0);
  const [positionX, setPositionX] = useState(0);
  const [positionY, setPositionY] = useState(0);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isOpen]);

  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      setStream(s);
      if (videoRef.current) {
        videoRef.current.srcObject = s;
      }
    } catch (err: any) {
      console.error("Camera error:", err);
      alert("No se pudo acceder a la cámara. Por favor permite los permisos.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="vto-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="vto-container">
          <div className="vto-header">
            <h3>Prueba Virtual: {product?.name}</h3>
            <button className="vto-close" onClick={onClose} aria-label="Cerrar prueba virtual"><X size={24} /></button>
          </div>

          <div className="vto-viewport">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="vto-video"
            />

            {/* The Glasses Overlay */}
            <motion.div
              drag
              dragMomentum={false}
              className="vto-glasses-box"
              style={{
                x: positionX,
                y: positionY,
                scale: scale,
                cursor: 'grab'
              }}
            >
              <img
                src={product?.image}
                alt="Try on glasses"
                className="vto-glasses-img"
              />
            </motion.div>

            <div className="vto-hint">
              Arrastra los lentes para ajustarlos a tu rostro
            </div>
          </div>

          <div className="vto-controls">
            <div className="control-group">
              <label><Maximize size={16} /> Tamaño</label>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.01"
                value={scale}
                onChange={(e) => setScale(parseFloat(e.target.value))}
                aria-label="Ajustar tamaño de lentes"
              />
            </div>

            <div className="control-group-grid">
              <div className="control-group">
                <label><Sliders size={16} /> Vertical</label>
                <input
                  type="range"
                  min="-200"
                  max="200"
                  step="1"
                  value={positionY}
                  onChange={(e) => setPositionY(parseInt(e.target.value))}
                  aria-label="Ajustar posición vertical"
                />
              </div>
              <div className="control-group">
                <label><Sliders size={16} /> Horizontal</label>
                <input
                  type="range"
                  min="-200"
                  max="200"
                  step="1"
                  value={positionX}
                  onChange={(e) => setPositionX(parseInt(e.target.value))}
                  aria-label="Ajustar posición horizontal"
                />
              </div>
            </div>

            <div className="vto-actions">
              <button className="btn btn-outline" onClick={() => { setScale(1.0); setPositionX(0); setPositionY(0); }}>
                Resetear
              </button>
              <button className="btn btn-primary" onClick={onClose}>
                Me encantan
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
