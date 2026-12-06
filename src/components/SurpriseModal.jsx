
import { X, Heart, Gift, Sparkles, Image, Video } from "lucide-react";

export default function SurpriseModal({ surprise, onClose }) {
  if (!surprise) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="surprise-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar sorpresa"
        >
          <X size={20} />
        </button>

        <div className="modal-decoration">
          <Sparkles size={22} />
          <span>DÍA {surprise.day}</span>
          <Sparkles size={22} />
        </div>

        <div className="modal-icon">
          {surprise.type === "photo" ? (
            <Image size={38} />
          ) : surprise.type === "video" ? (
            <Video size={38} />
          ) : surprise.type === "gift" ? (
            <Gift size={38} />
          ) : (
            <Heart size={38} />
          )}
        </div>

        <span className="modal-type">
          {surprise.type === "message" && "UN MENSAJE PARA TI"}
          {surprise.type === "photo" && "UN RECUERDO ESPECIAL"}
          {surprise.type === "video" && "UNA SORPRESA EN VIDEO"}
          {surprise.type === "activity" && "UNA ACTIVIDAD ESPECIAL"}
          {surprise.type === "gift" && "TU REGALO DE NAVIDAD"}
        </span>

        <h2>{surprise.title}</h2>

        <p>{surprise.description}</p>

        {surprise.image && (
          <img
            className="surprise-image"
            src={surprise.image}
            alt={surprise.title}
          />
        )}

        {surprise.type === "photo" && !surprise.image && (
          <div className="media-placeholder">
            <Image size={30} />
            <span>Aquí podrás colocar una fotografía</span>
          </div>
        )}

        {surprise.type === "video" && (
  <div className="video-container">
    {surprise.videoUrl ? (
      <video
        className="surprise-video"
        src={surprise.videoUrl}
        controls
        playsInline
        preload="metadata"
        poster={surprise.poster || undefined}
      >
        Tu navegador no puede reproducir este video.
      </video>
    ) : (
      <div className="media-placeholder">
        <Video size={30} />
        <span>Próximamente habrá un video especial</span>
      </div>
    )}
  </div>
)}

        <div className="modal-footer">
          <Heart size={15} fill="currentColor" />
          <span>Con mucho cariño</span>
        </div>

        <button className="modal-button" onClick={onClose}>
          Cerrar sorpresa
        </button>
      </div>
    </div>
  );
}
