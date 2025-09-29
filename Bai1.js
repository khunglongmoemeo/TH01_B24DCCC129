import React, { useState } from "react";

function TextCounter() {
    const [text, setText] = useState("");
    const handleInput = (e) => {
        setText(e.target.value);
    };
    const length = text.length;
    const maxLength = length > 100;
    return (
        <div><h1>Bai 1</h1>
             <h2>Bộ Đếm Ký Tự</h2>
 <input
        type="text"
        value={text}
        onChange={handleInput}
        placeholder="Nhập văn bản"/>

    <p style={{ color: maxLength ? "red" : "black" }}>
    Số ký tự: {length}</p>

    {maxLength && (<p style={{ color: "red" }}>Vượt quá 100 ký tự!</p>
            )}
        </div>
    );
}

export default TextCounter;
