import { getLegendStyle } from "@/utils/legendStyler";
import { useEffect, useRef, useState } from "react";
import ForceGraph2D from "react-force-graph-2d";
import { useNavigate } from "react-router-dom";
import * as S from "./styles";

const GraphView = ({data}) => {
    const navigate = useNavigate();
    const containerRef = useRef(null);
    const [size, setSize] = useState({
        width: 0,
        height: 0
    });
    const [hoveredNode, setHoveredNode] = useState(null);

    useEffect(() => {
        const observer = new ResizeObserver(([entry]) => {
            setSize({
                width: entry.contentRect.width,
                height: entry.contentRect.height
            });
        });

        observer.observe(containerRef.current);

        return () => observer.disconnect();
    }, []);
    
    const handleNodeClick = (node) => {
        navigate(
            `/dictionary/item/${node.id}`
        );
    };

    const renderNodeLabel = (node, ctx, globalScale) => {
        const isHovered = hoveredNode?.id === node.id;
        const label = node.topic ?? node.id;
        const fontSize = (isHovered ? 14 : 11) / globalScale;
        const color = getColor(getLegendStyle(node.dictionaryType).text);

        ctx.save();

        ctx.font = `${isHovered ? 600 : 400} ${fontSize}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillStyle = isHovered ? color : "#8990A8";

        ctx.fillText(
            label,
            node.x,
            node.y + 5 + 4 / globalScale
        );

        ctx.restore();
    };

    const getColor = (variable) => {
        return getComputedStyle(
            containerRef.current ?? document.documentElement
        ).getPropertyValue(variable).trim();
    };

    return (
        <S.GraphContainer ref={containerRef}>
            {size.width > 0 && size.height > 0 && (
                <ForceGraph2D
                    graphData={data}
                    width={size.width}
                    height={size.height}
                    backgroundColor="var(--color-bg-subtle)"
                    minZoom={0.1}
                    maxZoom={12}
                    nodeRelSize={5}
                    nodeColor={(node) => getColor(getLegendStyle(node.dictionaryType).text)}
                    nodeLabel={() => ""}
                    nodeCanvasObjectMode={() => "after"}
                    nodeCanvasObject={renderNodeLabel}

                    linkColor={() => "#E2E8F0"}
                    linkWidth={0.8}

                    enableNodeDrag={true}
                    enableZoomInteraction={true}

                    onNodeHover={setHoveredNode}
                    onNodeClick={handleNodeClick}
                />
            )}
        </S.GraphContainer>
    );
}

export default GraphView;