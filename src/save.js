/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { RichText, useBlockProps } from "@wordpress/block-editor";
const { EBDisplayIcon } = window.EBNumberCounterControls;
/**
 * Internal dependencies
 */
import { cleanNumber } from "./counter-helpers";

const TAGS = ["h1", "h2", "h3", "h4", "h5", "h6", "p", "div", "span"];
const safeTag = (t, d) => (TAGS.includes(t) ? t : d);

export const legacyNumber = (value) =>
    value ? Math.floor(Math.abs(value)) : 0;

// keepEmptyImage reproduces the 1.2.1 markup, which printed <img src=""> before an image
// was picked, so the deprecation in deprecated.js can still validate those blocks.
// isLegacy reproduces the markup up to 1.2.5: no alt on the image, and numbers saved as
// positive whole numbers.
const Save = ({ attributes, keepEmptyImage = false, isLegacy = false }) => {
    const {
        // blockId attribute for making unique className and other uniqueness ⬇
        blockId,

        // counter settings attributes ⬇
        target,
        duration,
        counterTitle,
        counterSuffix,
        counterPrefix,
        startValue,
        isShowSeparator,
        separator,

        //
        media,
        selectedIcon,
        imageUrl,
        imageAlt,
        titleLevel,
        classHook,
    } = attributes;

    const CounterTitleTag = safeTag(attributes.counterTitleLevel, "h4");
    const TitleTag = safeTag(titleLevel, "h3");
    const saveNumber = isLegacy ? legacyNumber : cleanNumber;

    return (
        <div {...useBlockProps.save()}>
            <div
                className={`eb-parent-wrapper eb-parent-${blockId} ${classHook}`}
            >
                <div className={`${blockId} eb-counter-wrapper`}>
                    {media === "icon" ? (
                        <div className="icon-img-wrapper">
                            <div className="eb-icon ">
                                <EBDisplayIcon icon={selectedIcon} className={`eb-counter-icon-data-selector`} />
                            </div>
                        </div>
                    ) : null}

                    {media === "image" && (imageUrl || keepEmptyImage) ? (
                        <div className="icon-img-wrapper">
                            <div className="eb-counter-image-wrapper">
                                <img
                                    className="eb-counter-image"
                                    src={imageUrl}
                                    alt={isLegacy ? undefined : imageAlt || ""}
                                />
                            </div>
                        </div>
                    ) : null}

                    <div className="counter-contents-wrapper">
                        <CounterTitleTag className="eb-counter-number">
                            <span className="eb-counter-prefix">
                                {counterPrefix}
                            </span>
                            <span
                                className="eb-counter eb-counter-number"
                                data-duration={legacyNumber(duration)}
                                data-startValue={saveNumber(startValue)}
                                data-target={saveNumber(target)}
                                data-separator={separator}
                                data-isShowSeparator={isShowSeparator}
                            >
                                0
                            </span>
                            <span className="eb-counter-suffix">
                                {counterSuffix}
                            </span>
                        </CounterTitleTag>

                        <RichText.Content
                            tagName={TitleTag}
                            className="eb-counter-title"
                            value={counterTitle}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Save;
