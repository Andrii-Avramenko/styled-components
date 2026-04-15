// import styled from 'styled-components'

// const ButtonStyled = styled.button`
//     color: white;
//     font-size: 1em;
//     margin: 1em;
//     padding: 15px;
//     border: 2px solid green;
//     border-radius: 10px;
//     background-color: blue;
//     transition: color ease 250ms,
//                 border-color ease 250ms,
//                 background-color ease 250ms;

//     &:hover,
//     &:focus {
//         border-color: red;
//         background-color: white;
//         color: black;
//     }
// `

import { ButtonStyled } from './Button.styled'

export const Button = () => {

  return (
    <div>
      <ButtonStyled>Замовити</ButtonStyled>
    </div>
  );
};
