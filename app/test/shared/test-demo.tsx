"use client";
import axios from "axios";
import { useState } from "react";
import { Select, Input, Button } from "rizzui";

interface OptionsProp {
  label: string;
  value: string;
}

export default function TestDemo() {
  const options = [
    { label: "Apple 🍎", value: "apple" },
    { label: "Banana 🍌", value: "banana" },
    { label: "Cherry 🍒", value: "cherry" },
  ];
  const [value, setValue] = useState<OptionsProp>(options[0]);
  const [abn, setAbn] = useState<string>("");
  const onSubmit = async (val: string) => {
    const myguid = process.env.NEXT_PUBLIC_GUID;
    const url = `https://abr.business.gov.au/json/AbnDetails.aspx?abn=${val}&callback=callback&guid=${myguid}`;
    const res = await axios.get(url);
    const response = res.data.replace(/^callback\(/, "").replace(/\)$/, "");
    console.log("res", JSON.parse(response).Message);
  };
  return (
    <>
      <div className="flex flex-col items-center justify-center w-[20%] m-6">
        <Select
          label="Select"
          options={options}
          value={value}
          onChange={(value) => {
            const v = value as OptionsProp;
            const selected = options.find((item) => item.value === v.value);
            setValue(selected as OptionsProp);
          }}
          clearable={value !== null}
          onClear={() => setValue(options[0])}
        />
      </div>
      <div>
        <Input
          label="ABN look up"
          placeholder="Please Enter ABN"
          onChange={(e) => setAbn(e.target.value)}
        />
        <Button
          className="m-2 p-4 rounded bg-blue-400"
          onClick={() => onSubmit(abn)}
        >
          ABN Look Up
        </Button>
      </div>
    </>
  );
}
