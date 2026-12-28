import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as S from "./styles";

const FolderNode = ({ node, depth = 0, onSelect }) => {
    const [isOpen, setIsOpen] = useState(depth === 0);

    const isDirectory = node.type === "DIRECTORY";
    const hasChildren = node.children?.length > 0;

    const handleClick = () => {
        if (isDirectory) {
            setIsOpen(prev => !prev);
        } else if (node.id != null) {
            onSelect(node.id);
        }
    };

    return (
        <S.NodeContainer>
            <S.NodeRow
                type="button"
                $isDirectory={isDirectory}
                title={node.path}
                aria-expanded={isDirectory ? isOpen : undefined}
                onClick={handleClick}
            >
                <S.ArrowArea>
                    {isDirectory && (
                        <S.Arrow $isOpen={isOpen} />
                    )}
                </S.ArrowArea>

                {
                    isDirectory
                        ? <S.FolderIcon $isOpen={isOpen} />
                        : <S.FileIcon />
                }

                <S.NodeName
                    className="typo-content-1"
                    $isDirectory={isDirectory}
                >
                    {node.name}
                </S.NodeName>

                {!isDirectory && node.summary && (
                    <S.Summary className="typo-content-3">
                        {node.summary}
                    </S.Summary>
                )}
            </S.NodeRow>

            {isDirectory && isOpen && hasChildren && (
                <S.ChildrenArea>
                    {node.children.map(child => (
                        <FolderNode
                            key={child.path}
                            node={child}
                            depth={depth + 1}
                            onSelect={onSelect}
                        />
                    ))}
                </S.ChildrenArea>
            )}
        </S.NodeContainer>
    );
};

const FolderView = ({ data }) => {
    const navigate = useNavigate();

    const handleSelect = (id) => {
        navigate(`/dictionary/item/${id}`);
    };

    return (
        <S.Container>
            {data?.roots?.map(root => (
                <FolderNode
                    key={root.path}
                    node={root}
                    onSelect={handleSelect}
                />
            ))}
        </S.Container>
    );
};

export default FolderView;