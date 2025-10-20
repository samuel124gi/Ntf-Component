import {
  ImageContainer,
  Text,
  InnerContainer,
  MainContainer,
  Heading,
  TextContainer,
  Container,
  LeftContainer,
  RightContainer,
  Line,
  Footer,
  CharacterImage,
  CharacterContainer,
  Name,
  FooterText,
  HoverContainer,
  ImagesContainer,
} from "./styles";
import image from "../../assets/images/image-equilibrium.jpg";
import Etherum from "../../assets/icons/icon-ethereum.svg";
import View from "../../assets/icons/icon-view.svg";
import Date from "../../assets/icons/icon-clock.svg";
import character from "../../assets/images/image-avatar.png";
const Main = () => {
  return (
    <MainContainer>
      <InnerContainer>
        <ImagesContainer>
          <ImageContainer src={image}></ImageContainer>
          <HoverContainer>
            <View />
          </HoverContainer>
        </ImagesContainer>
        <TextContainer>
          <Heading>Equilibrium #3429</Heading>
          <Text>Our Equilibrium collection promotes balance and calm.</Text>
          <Container>
            <LeftContainer>
              <Etherum /> 0.041 ETH
            </LeftContainer>
            <RightContainer>
              <Date /> 3 days left
            </RightContainer>
          </Container>
          <Line />
          <Footer>
            <CharacterContainer>
              <CharacterImage src={character} />
            </CharacterContainer>
            <FooterText>
              Creation of <Name>Sammy Tech</Name>
            </FooterText>
          </Footer>
        </TextContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
