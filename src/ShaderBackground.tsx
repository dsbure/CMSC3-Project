import { Component, useEffect, useState, type ReactNode } from 'react';
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';
import { BrowserView } from 'react-device-detect';

// If the shader ever fails, show nothing (the CSS gradient underneath stays)
class SafeBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.error('Shader failed:', error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Same query the CSS uses, so the shader and the stylesheet always agree
const DARK_QUERY = '(prefers-color-scheme: dark)';

function usePrefersDark(): boolean {
  const [dark, setDark] = useState(() => typeof window !== 'undefined' && window.matchMedia(DARK_QUERY).matches);

  useEffect(() => {
    const mq = window.matchMedia(DARK_QUERY);
    const onChange = (e: MediaQueryListEvent) => setDark(e.matches);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return dark;
}

// Light = your original look. Dark = the same orange > tan > lavender flow,
// pulled down to ember > plum > indigo (matches #shader-bg in dark-mode.css).
const PALETTE = {
  light: { color1: '#ff5005', color2: '#dbba95', color3: '#d0bce1', brightness: 1.2 },
  dark: { color1: '#9a3410', color2: '#4a2f45', color3: '#26265a', brightness: 0.8 },
} as const;

const ShaderBackground: React.FC = () => {
  const colors = PALETTE[usePrefersDark() ? 'dark' : 'light'];

  return (
    <BrowserView>
      <div id="shader-bg" aria-hidden="true">
        <SafeBoundary>
          <ShaderGradientCanvas style={{ width: '100%', height: '100%' }} pixelDensity={1} fov={45}>
            <ShaderGradient
              animate="on"
              brightness={colors.brightness}
              cAzimuthAngle={180}
              cDistance={3.6}
              cPolarAngle={90}
              cameraZoom={1}
              color1={colors.color1}
              color2={colors.color2}
              color3={colors.color3}
              envPreset="city"
              grain="on"
              lightType="3d"
              positionX={-1.4}
              positionY={0}
              positionZ={0}
              reflection={0.1}
              rotationX={0}
              rotationY={10}
              rotationZ={50}
              shader="defaults"
              type="plane"
              uAmplitude={1}
              uDensity={1.3}
              uFrequency={5.5}
              uSpeed={0.4}
              uStrength={4}
              uTime={0}
              wireframe={false}
            />
          </ShaderGradientCanvas>
        </SafeBoundary>
      </div>
    </BrowserView>
  );
};

export default ShaderBackground;
