import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import styled, { keyframes } from "styled-components";

// 🔹 Keyframe animation for loading dots
const blink = keyframes`
  0%, 100% { opacity: 0.3; }
  50% { opacity: 1; }
`;

// 🔹 Styled Components for Splash Screen
const SplashContainer = styled.div`
  background-color: black;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  text-align: center;
`;

const SplashIcon = styled(motion.img)`
  width: 180px;
  height: 180px;
  margin-bottom: 20px;
`;

const SplashText = styled(motion.h1)`
  color: white;
  font-size: 28px;
  font-weight: bold;
  letter-spacing: 1px;
`;

const LoadingDots = styled(motion.div)`
  font-size: 32px;
  color: white;

  span {
    animation: ${blink} 1.5s infinite;
  }

  span:nth-child(2) {
    animation-delay: 0.2s;
  }

  span:nth-child(3) {
    animation-delay: 0.4s;
  }
`;

const icons = ["/images/logo.PNG"]; // Direct URL if image is in the public folder

const SplashScreen = () => {
  const [randomIcon, setRandomIcon] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * icons.length);
    setRandomIcon(icons[randomIndex]);

    console.log("Splash Screen Loaded");

    setTimeout(() => {
      navigate("/login");
    }, 3000);
  }, [navigate]);

  return (
    <SplashContainer>
      <SplashIcon
        src={randomIcon}
        alt="Logo"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />
      <SplashText
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Welcome to Learning Hub
      </SplashText>
      <LoadingDots
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span>.</span><span>.</span><span>.</span>
      </LoadingDots>
    </SplashContainer>
  );
};

export default SplashScreen;
