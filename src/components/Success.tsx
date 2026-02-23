import { useState, useEffect } from "react";
import Image from "next/image";

export default function Reward() {
  const [hasBalloons, setHasBalloons] = useState(true);
  const [rewardId] = useState(() => randomInt(6));
  const rewardImgPath = `/assets/images/rewards/${rewardId}.webp`;
  const rewardSoundPath = `/assets/sounds/barking-puppy.mp3`;
  // FIXME: the balloons are re-calculated on every render which is wasteful
  // FIXME: they're also calculated when they're never used...
  const balloons = Array.from({ length: 100 }, (_, index) => (
    <Balloon key={index} />
  ));

  useEffect(() => {
    const handler = () => setHasBalloons(false);
    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, []);

  return (
    <div>
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-gray-200">
        <Image src={rewardImgPath} alt="Happy dog" width="1000" height="570" />
        <audio src={rewardSoundPath} autoPlay></audio>
        <button
          className="mt-5 rounded-md bg-blue-500 px-5 py-2 text-lg font-medium tracking-wider text-white capitalize hover:bg-blue-700"
          onClick={() => {
            window.location.reload();
          }}
        >
          restart
        </button>
      </div>

      {hasBalloons && (
        <div className="fixed inset-0 flex h-screen flex-wrap">{balloons}</div>
      )}
    </div>
  );
}

function randomInt(ceil: number): number {
  return Math.floor(Math.random() * ceil);
}

function Balloon() {
  const r = randomInt(255);
  const g = randomInt(255);
  const b = randomInt(255);
  const mt = randomInt(200);
  const ml = randomInt(50);
  const dur = randomInt(5) + 5;

  return (
    <div
      className="relative h-[125px] w-[105px] rounded-[75%_75%_70%_70%]"
      style={{
        backgroundColor: `rgba(${r},${g},${b},0.7)`,
        color: `rgba(${r},${g},${b},0.7)`,
        boxShadow: `inset -7px -3px 10px rgba(${r - 10},${g - 10},${b - 10},0.7)`,
        margin: `${mt}px 0 0 ${ml}px`,
        animation: `balloon-float ${dur}s ease-in infinite`,
      }}
    >
      <div className="absolute right-0 bottom-[-17px] left-0 text-center">
        ▲
      </div>
    </div>
  );
}
