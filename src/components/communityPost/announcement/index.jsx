import * as S from "./styles";

const AnnouncementPost = ({post}) => {
    return (
        <S.Container>
            {post.content}
        </S.Container>
    );
}

export default AnnouncementPost;