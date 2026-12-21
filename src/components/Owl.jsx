
import './Owl.css';

function Owl({ y = 0 }) {
  return (
    <div
  className="owl-container"
  style={{
    transform: `translate(-50%, calc(-50% + ${y}px))`
  }}
>
      <svg
        className="owl"
        viewBox="0 0 200 180"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="purpleGlow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Wings */}
        <path
        className="owl-wing-left"
          d="M70 75 L25 48 L38 82 L15 88 L55 115 L78 110 Z"
          fill="#21113d"
          stroke="#9b42ff"
          strokeWidth="3"
        />

        <path
        className="owl-wing-right"
          d="M130 75 L175 48 L162 82 L185 88 L145 115 L122 110 Z"
          fill="#21113d"
          stroke="#9b42ff"
          strokeWidth="3"
        />

        {/* Body */}
        <path
          d="M60 65 L48 35 L78 48 L100 30 L122 48 L152 35 L140 65
          Q155 125 100 150 Q45 125 60 65"
          fill="#160d2b"
          stroke="#a64dff"
          strokeWidth="4"
          filter="url(#purpleGlow)"
        />

        {/* Face */}
        <path
          d="M65 78 Q100 45 135 78 L130 110 Q100 135 70 110 Z"
          fill="#30204d"
        />

        {/* Eyes */}
        <circle cx="80" cy="88" r="13" fill="#080516" />
        <circle cx="120" cy="88" r="13" fill="#080516" />

        <circle
          cx="80"
          cy="88"
          r="8"
          fill="#d36bff"
          filter="url(#purpleGlow)"
        />

        <circle
          cx="120"
          cy="88"
          r="8"
          fill="#d36bff"
          filter="url(#purpleGlow)"
        />

        {/* Beak */}
        <path d="M94 105 L106 105 L100 116 Z" fill="#c58aff" />

        {/* Feet */}
        <path
          d="M80 143 L76 155 M80 155 L70 158
          M120 143 L124 155 M120 155 L130 158"
          stroke="#a64dff"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default Owl;
