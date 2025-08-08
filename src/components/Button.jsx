// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

function Button(props) {
    const {bgColor} = props;
    return(
        <button css={css`
            width: 171.19px;
            height: 50px;
            border-radius: 4px;
            color: white;
            background-color: ${bgColor};
            `}>Large</button>
    )
}

export default Button;