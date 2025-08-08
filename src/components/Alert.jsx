// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

function Alert(props) {
    const {icon,message,bgColor} = props;

    return(
        <div css={css`
            border-radius: 10px;
            width: 650px;
            height: 76px;
            display: flex;
            flex-direction: row;
            align-items: center;
            background-color: ${bgColor};
            font-weight: bold;
            font-size: 20px`}>
            <div css={css`display: flex; position: relative; left: 20px; gap: 20px`}>
               <img src={icon} alt="icon" />
               <span css={css`color: #444444`}>{message}</span>
            </div>  
        </div>
    )

      
}

export default Alert;
