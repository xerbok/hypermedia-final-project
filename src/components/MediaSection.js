import Leaf3D from "./Leaf3D";


export default function MediaSection({ cityName, promoVideo, ambienceAudio }) {
  return (
    <div>
      <h2 className="h2">Multimedia content</h2>
      <p className="p">
        Promo video + ambient audio + a simple 3D animation.
      </p>

      <div className="mediaGrid">
        <div className="mediaItem">
          <div className="metaRow">
            <strong>Promo video</strong>
            <span className="tag">MP4</span>
          </div>
            <p className="p">
              A short promotional video about Figueres city and its main attractions.
            </p>
          <video className="video" controls playsInline>
            <source src={promoVideo} type="video/mp4" /> 
              Your navigator does not support the video tag.
          </video>
        </div>

        <div className="mediaItem">
          <div className="metaRow">
            <strong>Ambient audio</strong>
          </div>
            <p className="p">
              Hymn of the UE Figueres, which is the main football club of Figueres.
            </p>
          <audio className="audio" controls>
            <source src={ambienceAudio} type="audio/mpeg" />
              Your navigator does not support the audio element.
          </audio>
        </div>
        <div className="mediaItem">
          <div className="metaRow">
            <strong>3D animation</strong>
          </div>
            <p className="p">
              Simple animation of the Figueres city leaf moving horizontally (representing the city's flag).
            </p>
          <Leaf3D cityName={cityName} />
        </div>
      </div>
    </div>
  );
}
