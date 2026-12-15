import {isImageSource, type SanityImageSource} from "@sanity/asset-utils";
import {DocumentIcon} from "@sanity/icons/Document";
import {WarningOutlineIcon} from "@sanity/icons/WarningOutline";
import {createImageUrlBuilder} from "@sanity/image-url";
import React, {useMemo} from "react";
import {isValidElementType} from "react-is";
import {useObservable} from "react-rx";
import {
	getPublishedId,
	getVersionFromId,
	type ImageUrlFitMode,
	isVersionId,
	type SanityDefaultPreviewProps,
	type SchemaType,
	useClient,
	useDocumentPreviewStore,
	useSchema,
} from "sanity";

import type {FolderTreeNode, TreeNode} from "../../../types";

const MissingDocumentIcon = () => <WarningOutlineIcon />;

const PreviewElement = React.memo(function PreviewElement(props: {
	item: Exclude<TreeNode, FolderTreeNode>; // Only accepts a PageTreeNode, FolderTreeNode is forbidden
	type: "media" | "title" | "subtitle";
	fallback?: React.ReactNode | string;
}): React.ReactNode {
	const schema = useSchema();
	const {_type} = props.item;
	const schemaType = schema.get(_type);

	if (!schemaType) {
		return null;
	}

	return <Preview schemaType={schemaType} {...props} />;
});

const Preview = React.memo(function Preview({
	schemaType,
	item,
	type,
	fallback,
}: {
	schemaType: SchemaType;
	item: Exclude<TreeNode, FolderTreeNode>;
	type: "media" | "title" | "subtitle";
	fallback?: React.ReactNode | string;
}): React.ReactNode {
	const documentPreviewStore = useDocumentPreviewStore();
	const publishedId = getPublishedId(item._id);
	const versionId = isVersionId(item._id)
		? getVersionFromId(item._id)
		: "drafts";
	const main = useObservable(
		useMemo(
			() =>
				documentPreviewStore.observeForPreview({_id: publishedId}, schemaType),
			[documentPreviewStore, publishedId, schemaType],
		),
	);
	const version = useObservable(
		useMemo(
			() =>
				documentPreviewStore.observeForPreview({_id: publishedId}, schemaType, {
					perspective: versionId ? [versionId] : undefined,
				}),
			[documentPreviewStore, publishedId, schemaType, versionId],
		),
	);

	const isLoading = main === undefined || version === undefined;
	const previewValues = main?.snapshot ||
		version?.snapshot || {
			title: <em>Missing document</em>,
			subtitle: <em>Document ID: {item._id}</em>,
			media: MissingDocumentIcon,
		};

	const showPreview =
		schemaType?.icon ||
		(typeof schemaType?.preview?.prepare === "function" && !isLoading);

	if (type === "media") {
		return showPreview ? (
			<PreviewMedia
				{...previewValues}
				isPlaceholder={isLoading}
				layout="default"
				icon={schemaType?.icon}
			/>
		) : !isLoading ? (
			fallback
		) : null;
	}

	if (type === "title") {
		return showPreview && previewValues?.title ? (
			<>{previewValues.title}</>
		) : (
			<>{fallback}</>
		);
	}

	if (type === "subtitle") {
		return showPreview && previewValues?.subtitle ? (
			<>{previewValues.subtitle}</>
		) : (
			<>{fallback}</>
		);
	}

	return null;
});

const PreviewMedia = (props: SanityDefaultPreviewProps): React.ReactElement => {
	const {icon, media: mediaProp, imageUrl, title} = props;

	const client = useClient({
		apiVersion: "2024-03-12",
	});
	const imageBuilder = React.useMemo(
		() => createImageUrlBuilder(client),
		[client],
	);

	// NOTE: This function exists because the previews provides options
	// for the rendering of the media (dimensions)
	const renderMedia = React.useCallback(
		(options: {
			dimensions: {
				width?: number;
				height?: number;
				fit: ImageUrlFitMode;
				dpr?: number;
			};
		}) => {
			const dimensions = options.dimensions
				? options.dimensions
				: {
						width: 100,
						height: 100,
						fit: "max" as ImageUrlFitMode,
						dpr: 1,
					};

			// Handle sanity image
			return (
				<img
					alt={typeof title === "string" ? title : undefined}
					referrerPolicy="strict-origin-when-cross-origin"
					style={{maxWidth: "100%"}}
					src={
						imageBuilder
							.image(
								mediaProp as SanityImageSource /*will only enter this code path if it's compatible*/,
							)
							.width(dimensions?.width || 100)
							.height(dimensions.height || 100)
							.fit(dimensions.fit)
							.dpr(dimensions.dpr || 1)
							.url() || ""
					}
				/>
			);
		},
		[imageBuilder, mediaProp, title],
	);

	const renderIcon = React.useCallback(() => {
		return React.createElement(icon || DocumentIcon);
	}, [icon]);

	const media = React.useMemo(() => {
		if (icon === false) {
			// Explicitly disabled
			return false;
		}

		if (isValidElementType(mediaProp)) {
			return mediaProp;
		}

		if (React.isValidElement(mediaProp)) {
			return mediaProp;
		}

		if (isImageSource(mediaProp)) {
			return renderMedia;
		}

		// Handle image urls
		if (typeof imageUrl === "string") {
			return (
				<img
					src={imageUrl}
					alt={typeof title === "string" ? title : undefined}
					referrerPolicy="strict-origin-when-cross-origin"
				/>
			);
		}

		// Render fallback icon
		return renderIcon;
	}, [icon, imageUrl, mediaProp, renderIcon, renderMedia, title]);

	if (typeof media === "number" || typeof media === "string") {
		return <>{media}</>;
	}

	if (typeof media === "object" && React.isValidElement(media)) {
		return media;
	}

	const Media = media as React.ComponentType;

	return <Media />;
};

PreviewMedia.displayName = "PreviewMedia";

export {PreviewElement};
