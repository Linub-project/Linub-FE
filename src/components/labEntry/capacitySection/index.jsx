import * as L from "@/apis/lab";
import refresh from "@/assets/icon/icon_refresh_disable.svg";
import IconButton from "@/components/common/button/icon";
import { SkeletonBox } from "@/components/common/skeleton/style";
import { useToast } from "@/contexts/toastContext";
import { useEffect, useState } from "react";
import * as S from "./styles";

const CapacitySection = () => {
    const { showToast } = useToast();
    const [capacity, setCapacity] = useState(null);

    const fetchCapacity = async () => {
        setCapacity(null);
        try {
            const response = await L.getLabCapacity();
            setCapacity(response.data);
        } catch (error) {
            showToast("현재 Lab 이용 현황을 가져올 수 없습니다.");
        }
    }

    useEffect(() => {
        fetchCapacity();
    }, []);

    return (
        <S.Container>
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px"
                }}
            >
                <p
                    className="typo-title-1"
                    style={{ color: "var(--color-text-primary)" }}
                >Linux Lab 이용 현황</p>
                <IconButton
                    icon={refresh}
                    width="16px"
                    height="16px"
                    onClick={() => fetchCapacity()}
                />
            </div>
            <S.CapacityArea>
                {capacity ? (
                    <>
                        <S.CapacityItem>
                            <span className="typo-title-1" style={{ color: "var(--color-text-default)" }}>
                                최대 동시 이용 수
                            </span>
                            <span className="typo-heading-2">
                                {capacity.max}
                            </span>
                        </S.CapacityItem>
                        <S.CapacityItem>
                            <span className="typo-title-1" style={{ color: "var(--color-text-default)" }}>
                                현재 이용 중
                            </span>
                            <span className="typo-heading-2" style={{ color: "var(--color-warning)" }}>
                                {capacity.current}
                            </span>
                        </S.CapacityItem>
                        <S.CapacityItem>
                            <span className="typo-title-1" style={{ color: "var(--color-text-default)" }}>
                                이용 가능 수
                            </span>
                            <span className="typo-heading-2" style={{ color: "var(--color-primary)" }}>
                                {capacity.available}
                            </span>
                        </S.CapacityItem>
                    </>
                ) : (
                    Array.from({ length: 3 }).map((_, idx) => (
                        <SkeletonBox key={idx} $h="55px"/>
                    ))
                )}
            </S.CapacityArea>
        </S.Container>
    );
}

export default CapacitySection;