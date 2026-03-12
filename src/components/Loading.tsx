import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  if (percent >= 100) {
    setTimeout(() => {
      setLoaded(true);
      setTimeout(() => {
        setIsLoaded(true);
      }, 1000);
    }, 600);
  }

  useEffect(() => {
    import("./utils/initialFX").then((module) => {
      if (isLoaded) {
        setClicked(true);
        setTimeout(() => {
          if (module.initialFX) {
            module.initialFX();
          }
          setIsLoading(false);
        }, 900);
      }
    });
  }, [isLoaded]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  const getLoadingText = () => {
    if (percent < 25) return "BOOTING AI KERNEL...";
    if (percent < 55) return "LOADING LLM PIPELINES...";
    if (percent < 85) return "RESOLVING EMBEDDINGS...";
    if (percent < 100) return "OPTIMIZING NEURAL NETS...";
    return "SYSTEM OPTIMAL";
  };

  return (
    <>
      <div className={`loading-header ${clicked && "loader-out"}`}>
        <div className="loader-title" data-cursor="disable">
          <div className="ai-hexa-logo">
            <div className="ai-hexa-inner"></div>
          </div>
          <div className="loader-name-info">
            <span className="loader-name">ASIM SHARIF</span>
            <span className="loader-role">AI ENGINEER</span>
          </div>
        </div>
        <div className="loader-status-premium">
          <div className="loader-spin-ring">
            <div className="spinner-arc"></div>
            <div className="spinner-arc inner"></div>
          </div>
          <div className="status-readout">
            <span className="readout-label">SYSTEM STATUS</span>
            <span className="readout-val">INITIALIZING NEURAL NET</span>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        {/* Deep Premium AI Fluid & Network Background */}
        <div className="ai-fluid-bg">
          <div className="fluid-orb orb-1"></div>
          <div className="fluid-orb orb-2"></div>
          <div className="fluid-orb orb-3"></div>
          <div className="network-dots-overlay"></div>
        </div>

        <div
          className={`loading-center-wrap ${clicked && "loading-clicked"}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          {/* Main Central Loader HUD */}
          <div className={`loading-hud ${loaded && "loading-complete"}`}>
            <div className="hud-brackets">
              <div className="hud-corner top-left"></div>
              <div className="hud-corner top-right"></div>
              <div className="hud-corner bottom-left"></div>
              <div className="hud-corner bottom-right"></div>
            </div>

            <div className="hud-content">
              <div className="hud-percent">
                {percent}<span className="percent-mark">%</span>
              </div>
              <div className="hud-text-dynamic">{getLoadingText()}</div>
              
              <div className="hud-progress-track">
                <div 
                  className="hud-progress-fill" 
                  style={{ width: `${percent}%` }}
                >
                  <div className="hud-progress-glow"></div>
                </div>
              </div>
            </div>
          </div>

          <div className={`welcome-gate ${loaded && "gate-visible"}`}>
            <div className="gate-text">ACCESS GRANTED</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;

  let interval = setInterval(() => {
    if (percent <= 50) {
      let rand = Math.round(Math.random() * 5);
      percent = percent + rand;
      setLoading(percent);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        percent = percent + Math.round(Math.random());
        setLoading(percent);
        if (percent > 91) {
          clearInterval(interval);
        }
      }, 2000);
    }
  }, 100);

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (percent < 100) {
          percent++;
          setLoading(percent);
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 2);
    });
  }
  return { loaded, percent, clear };
};
