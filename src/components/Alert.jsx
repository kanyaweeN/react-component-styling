// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

export function Alert(props) {
    const { name, color, icon } = props
    return (
        <div
            css={css`
                    background-color: ${color};
                    width: 500px;
                    height: 50px;
                    display: flex;
                    align-items: center;
                    justify-content: flex-start;
                    border-radius: 6px;
                    border: 1px solid transparent;
                    padding: 0 12px;
                `}
        >
            <img
                src={icon} css={css`
                    width: 24px;
                    height: 24px;
                    padding-right: 12px;
                `}
            />
            <span
                css={css`
                    background-color: ${color};
                    color: black;
                    font-weight: 700;
                    text-align: left;
                `}
            >
                {name}
            </span>
        </div>
    )
}
