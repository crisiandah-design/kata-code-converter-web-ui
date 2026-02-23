import React from "react";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import codeConverterReducer from "../../store/code-converter/code-converter.reducer";
import CodeConverter from "./CodeConverter";

describe("CodeConverter", () => {
  it("renders title", () => {
    const store = configureStore({
      reducer: {
        codeConverter: codeConverterReducer
      }
    });

    render(
      <Provider store={store}>
        <CodeConverter />
      </Provider>
    );

    expect(screen.getByText(/Code Converter/i)).toBeInTheDocument();
  });
});
