/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

export function Button(props) {
    const { name, color } = props
    return (
        <div css={css`
                    display: flex;
                    flex-direction: row;
                    text-align: left;
                `}>
            <div css={css`
                    width: 180px;
                    height: 50px;
                `}>
                <span
                    css={css`
                    font-size: 20px;
                `}
                >
                    {name}
                </span></div>
            <button
                css={css`
                background-color: ${color};
                width: 180px;
                height: 50px;
                color: #FFFFFF;
            `}
            >
                Large
            </button>
        </div>
    )
}