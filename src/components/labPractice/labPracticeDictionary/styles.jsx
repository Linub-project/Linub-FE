import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: 0;
    background-color: var(--white);
    border: 1px solid var(--color-border);
    border-radius: 6px;
    overflow: hidden;
`

export const Header = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 16px 24px;
    border-bottom: 1px solid var(--color-border);
`

export const DictionaryFrame = styled.iframe`
    display: block;
    width: 100%;
    height: 600px;
    border: none;
    background-color: var(--white);
`