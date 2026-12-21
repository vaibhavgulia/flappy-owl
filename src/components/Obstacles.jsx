
import './Obstacles.css';

function Obstacles({ x, topHeight, gap = 190 }) {
  return (
    <div
      className="obstacle-pair"
      style={{
        left: `${x}px`,
        '--top-height': `${topHeight}px`,
        '--gap': `${gap}px`
      }}
    >
      <div className="obstacle obstacle-top" />
      <div className="obstacle obstacle-bottom" />
    </div>
  );
}

export default Obstacles;
