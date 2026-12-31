import { getErrorMessage } from "@/apis/error";
import Image from "@/components/common/image";
import { useAuth } from "@/contexts/authContext";
import { getAccessToken, subscribeAccessToken } from "@/utils/tokenStore";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// This key only scopes displayed data. The API still authorizes each request.
const getViewerKey = (token) => {
    if (!token) return null;

    try {
        const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
        const { sub, role } = JSON.parse(atob(payload));
        if (typeof sub === "string" && typeof role === "string") {
            return `${sub}:${role}`;
        }
    } catch {
        // A token with unreadable claims cannot identify the current viewer.
    }

    return undefined;
};

const getCurrentViewer = () => getViewerKey(getAccessToken());

const readErrorMessage = async (error) => {
    let data = error.response?.data;

    if (data instanceof Blob && data.type.includes("json")) {
        try {
            data = JSON.parse(await data.text());
        } catch {
            return null;
        }
    }

    return typeof data?.message === "string" && data.message.trim()
        ? getErrorMessage({ response: { data } })
        : null;
};

const ImageRequest = ({ fetchImage, resourceKey, viewer, fallback, ...props }) => {
    const fetchImageRef = useRef(fetchImage);
    const [image, setImage] = useState({ loading: true, url: null, message: null });

    useEffect(() => {
        fetchImageRef.current = fetchImage;
    }, [fetchImage]);

    useEffect(() => {
        const controller = new AbortController();
        let objectUrl = null;

        const release = () => {
            controller.abort();
            if (objectUrl) {
                URL.revokeObjectURL(objectUrl);
                objectUrl = null;
            }
        };

        const isCurrent = () => !controller.signal.aborted && getCurrentViewer() === viewer;
        const unsubscribe = subscribeAccessToken((token) => {
            if (getViewerKey(token) === viewer) return;

            release();
            setImage({ loading: false, url: null, message: null });
        });

        const load = async () => {
            if (!isCurrent()) return;

            try {
                const { data } = await fetchImageRef.current(resourceKey, { signal: controller.signal });
                if (!isCurrent()) return;

                if (!(data instanceof Blob) || !data.size || !data.type.startsWith("image/")) {
                    setImage({ loading: false, url: null, message: null });
                    return;
                }

                objectUrl = URL.createObjectURL(data);
                setImage({ loading: false, url: objectUrl, message: null });
            } catch (error) {
                if (!isCurrent()) return;

                const message = await readErrorMessage(error);
                if (isCurrent()) {
                    setImage({ loading: false, url: null, message });
                }
            }
        };

        // StrictMode can clean up the first setup before the request is sent.
        queueMicrotask(load);

        return () => {
            unsubscribe();
            release();
        };
    }, [resourceKey, viewer]);

    return (
        <Image
            key={image.url}
            {...props}
            src={null}
            objectUrl={image.url}
            fallback={image.loading ? <span role="status">이미지를 불러오는 중입니다.</span> : image.message ?? fallback}
        />
    );
};

const PrivateImage = ({ fetchImage, resourceKey, revision, enabled = true, requiresAuth = true, ...props }) => {
    const { isAuthReady, user } = useAuth();
    const viewer = useSyncExternalStore(subscribeAccessToken, getCurrentViewer);
    const expectedViewer = user ? `${user.userId}:${user.role}` : null;

    if (!enabled || resourceKey == null || resourceKey === "" || !isAuthReady
        || viewer !== expectedViewer || (requiresAuth && !viewer)) {
        return <Image {...props} src={null} objectUrl={null} />;
    }

    return (
        <ImageRequest
            key={JSON.stringify([viewer, resourceKey, revision])}
            {...props}
            fetchImage={fetchImage}
            resourceKey={resourceKey}
            viewer={viewer}
        />
    );
};

export default PrivateImage;
