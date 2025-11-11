function TextBlock({ heading, comment }: { heading: string; comment?: string }) {
    return (
        <div className="flex flex-col w-full gap-[12px]">
            <p className="text-[24px]/[28px] font-semibold text-center">{heading}</p>
            {comment && <p className="text-[14px]/[18px] font-regular text-center">{comment}</p>}
        </div>
    );
}

export default TextBlock;
