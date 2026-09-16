import sosMotociclistasImg from "@/assets/sos-motociclistas.png.asset.json";
import sosMotociclistasVideo from "@/assets/sos-motociclistas-clean-v2.webm.asset.json";

export function SosMotociclistasAnimation() {
  return (
    <div className="mx-auto flex w-full max-w-sm items-center justify-center">
      <video
        className="aspect-square w-full object-contain motion-reduce:hidden"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label="Botão SOS sendo pressionado e enviando um pedido de ajuda pelo Brasil"
      >
        <source src={sosMotociclistasVideo.url} type="video/webm" />
      </video>
      <img
        src={sosMotociclistasImg.url}
        alt="Botão vermelho SOS Motociclistas para pedidos de ajuda"
        className="hidden aspect-square w-full object-contain mix-blend-multiply motion-reduce:block"
      />
    </div>
  );
}