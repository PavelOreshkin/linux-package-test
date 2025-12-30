import React from "react";

const ButtonWrapper = ({ dataQa, children, ...rest }: any) => {
  return <button {...rest}>{children}</button>;
};

const Title = ({ children, ...rest }: any) => {
  return <h1 {...rest}>{children}</h1>;
};

const Modal = {
  Title: ({ children, ...rest }: any) => (
    <Title children={children} {...rest} />
  ),
};

export const App = () => {
  const handleClickCustom1 = (props: any) => {
    console.log("handleClickCustom1");
  };
  const handleClickCustom2 = () => {
    console.log("handleClickCustom2");
  };
  const handleClickCustom3 = () => {
    console.log("handleClickCustom3");
  };
  const handleClickCustom4 = () => {
    console.log("handleClickCustom4");
  };
  const onChangeInput = () => {
    console.log("onChangeInput");
  };
  const handleCreateSomething = () => {
    console.log("handleCreateSomething");
  };

  const handleClickListButton = (index: number) => {
    console.log(index);
  };

  return (
    <div className="Component1ClassName">
      <button className="className1" onClick={handleClickCustom1}>
        кнопка 1
      </button>
      <div onClick={handleClickCustom4}>
        <p>
          <button className="className3" onClick={handleClickCustom3}>
            кнопка 2
          </button>
        </p>
      </div>
      <button className="className2" onClick={handleClickCustom2} id="123">
        кнопка 3
      </button>
      <ButtonWrapper onClick={handleCreateSomething}>text</ButtonWrapper>
      <input type="text" name="someName" onChange={onChangeInput} />
      <a href="http://google.com" target="_blank" id="1 2 3">
        ссылка
      </a>
      <ul>
        {Array.from({ length: 10 }).map((_, index) => (
          <button key={index} onClick={() => handleClickListButton(index)}>
            кнопка {index}
          </button>
        ))}
      </ul>

      <Modal.Title>title</Modal.Title>
    </div>
  );
};

export default App;
