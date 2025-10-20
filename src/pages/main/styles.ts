import styled from "@emotion/styled";
import colors from "../../styles/colors";

export const MainContainer = styled.div`
  width: 100%;
  height: 100vh;
  background: ${colors.primary01};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

export const InnerContainer = styled.div`
  width: 350px;
  padding: 20px 24px;
  max-width: 350px;
  margin: 0px auto;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
  gap: 24px;
  background-color: ${colors.primary02};
`;
export const ImagesContainer = styled.div`
  position: relative;
`;
export const HoverContainer = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  position: absolute;
  border-radius: 10px;
  opacity: 0;
  background: rgba(0, 255, 248, 0);
  top: 0px;
  &:hover {
    display: flex;
    opacity: 1;
    background: rgba(0, 255, 248, 0.5);
  }
`;

export const ImageContainer = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 10px;
  object-fit: cover;
  position: relative;
  &:hover {
    position: relative;
  }
`;
export const Container = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
`;

export const LeftContainer = styled.div`
  display: flex;
  gap: 10px;
  color: ${colors.secondary03};
  font-size: 16px;
  font-weight: 300;
  align-items: center;
`;
export const RightContainer = styled.div`
  display: flex;
  gap: 10px;
  color: ${colors.secondary02};
  font-size: 16px;
  font-weight: 300;
  line-height: 125%;
  align-items: center;
`;
export const TextContainer = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-direction: column;
`;
export const Heading = styled.h1`
  font-size: 22px;
  letter-spacing: 0px;
  font-weight: bold;
  line-height: 120%;
  color: ${colors.white};
`;

export const Text = styled.div`
  font-size: 15px;
  letter-spacing: 0.19px;
  font-weight: 300;
  line-height: 140%;
  color: ${colors.secondary02};
`;

export const Line = styled.div`
  background-color: ${colors.secondary01};
  height: 1px;
  width: 100%;
`;
export const CharacterContainer = styled.div`
  width: 33px;
  height: 32px;
  overflow: hidden;
  border-radius: 50%;
`;

export const CharacterImage = styled.img`
  height: 100%;
  width: 100%;
  object-fit: cover;
`;

export const Footer = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 16px;
  letter-spacing: 0px;
  font-weight: 300;
  line-height: auto;
  color: ${colors.secondary02};
`;
export const FooterText = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const Name = styled.span`
  color: ${colors.white};
`;
