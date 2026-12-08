import { jsxs, jsx } from "react/jsx-runtime";
import { useRef, useEffect, useState } from "react";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { UploadCloud, Star, X, Wand2, Trash2 } from "lucide-react";
import { B as Badge } from "./badge-B8ph6SKh.js";
import ReactQuill from "react-quill";
function ProductImageUploader({
  images,
  onChange,
  maxFiles = 5
}) {
  const inputRef = useRef(null);
  useEffect(() => {
    return () => {
      images.forEach((img) => {
        if (img.file && img.preview.startsWith("blob:")) {
          URL.revokeObjectURL(img.preview);
        }
      });
    };
  }, []);
  const handleFileSelect = (e) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files);
    if (images.length + newFiles.length > maxFiles) {
      alert(`You can only upload up to ${maxFiles} images.`);
      return;
    }
    const newImageObjs = newFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      isPrimary: images.length === 0 && newFiles[0] === file
      // first image is primary initially
    }));
    onChange([...images, ...newImageObjs]);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };
  const removeImage = (index) => {
    const newImages = [...images];
    const removed = newImages.splice(index, 1)[0];
    if (removed.file && removed.preview.startsWith("blob:")) {
      URL.revokeObjectURL(removed.preview);
    }
    if (removed.isPrimary && newImages.length > 0) {
      newImages[0].isPrimary = true;
    }
    onChange(newImages);
  };
  const setPrimary = (index) => {
    const newImages = images.map((img, i) => ({
      ...img,
      isPrimary: i === index
    }));
    const primaryImg = newImages.splice(index, 1)[0];
    newImages.unshift(primaryImg);
    onChange(newImages);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: `border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center bg-gray-50/50 hover:bg-gray-50 transition-colors cursor-pointer ${images.length >= maxFiles ? "opacity-50 pointer-events-none" : ""}`,
        onClick: () => inputRef.current?.click(),
        children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "file",
              ref: inputRef,
              className: "hidden",
              multiple: true,
              accept: "image/png, image/jpeg, image/webp",
              onChange: handleFileSelect
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center mb-3", children: /* @__PURE__ */ jsx(UploadCloud, { className: "h-6 w-6 text-blue-600" }) }),
          /* @__PURE__ */ jsx("p", { className: "text-sm font-medium text-gray-900", children: "Click to upload images" }),
          /* @__PURE__ */ jsxs("p", { className: "text-xs text-gray-500 mt-1", children: [
            "PNG, JPG or WEBP (max ",
            maxFiles,
            " images)"
          ] })
        ]
      }
    ),
    images.length > 0 && /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4", children: images.map((img, index) => /* @__PURE__ */ jsxs(
      "div",
      {
        className: "relative group rounded-md border overflow-hidden bg-white aspect-square flex items-center justify-center",
        children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: img.preview,
              alt: `Preview ${index}`,
              className: "w-full h-full object-cover"
            }
          ),
          img.isPrimary && /* @__PURE__ */ jsxs("div", { className: "absolute top-2 left-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded shadow flex items-center gap-1", children: [
            /* @__PURE__ */ jsx(Star, { className: "h-3 w-3 fill-yellow-900" }),
            " ",
            "Primary"
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2", children: [
            /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  removeImage(index);
                },
                className: "bg-white/90 hover:bg-white text-red-600 rounded-full p-1.5 shadow",
                children: /* @__PURE__ */ jsx(X, { className: "h-4 w-4" })
              }
            ) }),
            !img.isPrimary && /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "secondary",
                size: "sm",
                className: "w-full text-xs h-8",
                onClick: (e) => {
                  e.stopPropagation();
                  setPrimary(index);
                },
                children: "Set Primary"
              }
            )
          ] })
        ]
      },
      index
    )) })
  ] });
}
function VariantBuilder({
  attributes,
  variants,
  onChange,
  basePrice,
  productName
}) {
  const [selectedAttributes, setSelectedAttributes] = useState([]);
  const [expandedVariant, setExpandedVariant] = useState(null);
  const cartesian = (...args) => args.reduce((a, b) => a.flatMap((d) => b.map((e) => [d, e].flat())));
  const generateCombinations = () => {
    if (selectedAttributes.length === 0) return;
    const activeAttrs = attributes.filter(
      (a) => selectedAttributes.includes(a.id)
    );
    const activeVals = activeAttrs.map((a) => a.values);
    let combinations = [];
    if (activeVals.length === 1) {
      combinations = activeVals[0].map((v) => [v]);
    } else if (activeVals.length > 1) {
      combinations = cartesian(...activeVals);
    }
    const newVariants = combinations.map((combo) => {
      const nameArr = Array.isArray(combo) ? combo : [combo];
      const nameStr = nameArr.map((v) => v.value).join(" / ");
      const skuSuffix = nameArr.map((v) => v.value.substring(0, 3).toUpperCase()).join("");
      const prefix = productName.substring(0, 3).toUpperCase() || "PRD";
      return {
        sku: `${prefix}-${skuSuffix}-${Math.floor(Math.random() * 1e3)}`,
        barcode: "",
        price: basePrice || "0",
        cost_price: "0",
        stock: "0",
        low_stock_alert: "5",
        attribute_values: nameArr.map((v) => v.id),
        images: [],
        _ui_name: nameStr
      };
    });
    onChange(newVariants);
  };
  const toggleAttribute = (attrId) => {
    if (selectedAttributes.includes(attrId)) {
      setSelectedAttributes((prev) => prev.filter((id) => id !== attrId));
    } else {
      setSelectedAttributes((prev) => [...prev, attrId]);
    }
  };
  const updateVariant = (index, field, value) => {
    const newVariants = [...variants];
    newVariants[index] = { ...newVariants[index], [field]: value };
    onChange(newVariants);
  };
  const removeVariant = (index) => {
    const newVariants = [...variants];
    newVariants.splice(index, 1);
    onChange(newVariants);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "bg-gray-50 p-4 rounded-lg border", children: [
      /* @__PURE__ */ jsxs("h3", { className: "font-semibold text-gray-900 mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(Wand2, { className: "h-4 w-4 text-primary" }),
        " Variant Generator"
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2 mb-4", children: attributes.map((attr) => /* @__PURE__ */ jsx(
        Badge,
        {
          variant: selectedAttributes.includes(attr.id) ? "default" : "outline",
          className: `cursor-pointer px-3 py-1 ${selectedAttributes.includes(attr.id) ? "bg-indigo-600 hover:bg-indigo-700" : "hover:bg-gray-100"}`,
          onClick: () => toggleAttribute(attr.id),
          children: attr.name
        },
        attr.id
      )) }),
      /* @__PURE__ */ jsxs(
        Button,
        {
          type: "button",
          variant: "default",
          onClick: generateCombinations,
          disabled: selectedAttributes.length === 0,
          className: "w-full sm:w-auto",
          children: [
            "Generate",
            " ",
            selectedAttributes.length > 0 ? "Combinations" : "Variants"
          ]
        }
      ),
      /* @__PURE__ */ jsx("p", { className: "text-xs text-gray-500 mt-2", children: "Select attributes above and click generate to create all combinations. Note: This will overwrite current rows." })
    ] }),
    variants.length > 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxs("h4", { className: "font-medium text-gray-900", children: [
        "Configured Variants (",
        variants.length,
        ")"
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "border rounded-md divide-y overflow-hidden", children: variants.map((v, i) => /* @__PURE__ */ jsxs("div", { className: "bg-white", children: [
        /* @__PURE__ */ jsxs("div", { className: "p-3 flex items-center justify-between gap-4 hover:bg-gray-50", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 flex-1", children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "sm",
                className: "h-8 w-8 p-0",
                onClick: () => setExpandedVariant(
                  expandedVariant === i ? null : i
                ),
                children: expandedVariant === i ? "-" : "+"
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "font-medium text-sm", children: v._ui_name })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx(
              Input,
              {
                className: "w-24 h-8 text-sm",
                placeholder: "Price",
                value: v.price,
                onChange: (e) => updateVariant(
                  i,
                  "price",
                  e.target.value
                )
              }
            ),
            /* @__PURE__ */ jsx(
              Input,
              {
                className: "w-20 h-8 text-sm",
                placeholder: "Stock",
                value: v.stock,
                onChange: (e) => updateVariant(
                  i,
                  "stock",
                  e.target.value
                )
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "icon",
                className: "text-red-500 h-8 w-8 hover:bg-red-50 hover:text-red-700",
                onClick: () => removeVariant(i),
                children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" })
              }
            )
          ] })
        ] }),
        expandedVariant === i && /* @__PURE__ */ jsxs("div", { className: "p-4 bg-gray-50/50 border-t grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsx(Label, { className: "text-xs", children: "SKU" }),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    className: "h-8 text-sm",
                    value: v.sku,
                    onChange: (e) => updateVariant(
                      i,
                      "sku",
                      e.target.value
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsx(Label, { className: "text-xs", children: "Barcode" }),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    className: "h-8 text-sm",
                    value: v.barcode,
                    onChange: (e) => updateVariant(
                      i,
                      "barcode",
                      e.target.value
                    )
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
              /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsx(Label, { className: "text-xs", children: "Price" }),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    className: "h-8 text-sm",
                    value: v.price,
                    onChange: (e) => updateVariant(
                      i,
                      "price",
                      e.target.value
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsx(Label, { className: "text-xs", children: "Cost Price" }),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    className: "h-8 text-sm",
                    value: v.cost_price,
                    onChange: (e) => updateVariant(
                      i,
                      "cost_price",
                      e.target.value
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsx(Label, { className: "text-xs text-green-600 font-medium", children: "Profit" }),
                /* @__PURE__ */ jsxs("div", { className: "h-8 bg-green-50 rounded-md border border-green-100 flex items-center px-3 text-sm text-green-700 font-semibold", children: [
                  "৳",
                  (Number(v.price) - Number(v.cost_price)).toFixed(2)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsx(Label, { className: "text-xs", children: "Stock" }),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    className: "h-8 text-sm",
                    value: v.stock,
                    onChange: (e) => updateVariant(
                      i,
                      "stock",
                      e.target.value
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsx(Label, { className: "text-xs", children: "Low Stock Alert" }),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    className: "h-8 text-sm",
                    value: v.low_stock_alert,
                    onChange: (e) => updateVariant(
                      i,
                      "low_stock_alert",
                      e.target.value
                    )
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2 border-l pl-4", children: [
            /* @__PURE__ */ jsx(Label, { className: "text-xs", children: "Variant Images" }),
            /* @__PURE__ */ jsx(
              ProductImageUploader,
              {
                images: v.images,
                onChange: (newImages) => updateVariant(
                  i,
                  "images",
                  newImages
                ),
                maxFiles: 3
              }
            )
          ] })
        ] })
      ] }, i)) })
    ] })
  ] });
}
const RichTextEditor = ({
  value,
  onChange,
  placeholder = "Enter description...",
  className = ""
}) => {
  const modules = {
    toolbar: [
      [{ "header": [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ "list": "ordered" }, { "list": "bullet" }],
      ["link", "clean"]
    ]
  };
  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "bullet",
    "link"
  ];
  return /* @__PURE__ */ jsxs("div", { className: `rich-text-editor bg-white rounded-md border border-input ${className}`, children: [
    /* @__PURE__ */ jsx(
      ReactQuill,
      {
        theme: "snow",
        value,
        onChange,
        modules,
        formats,
        placeholder,
        className: "min-h-[200px]"
      }
    ),
    /* @__PURE__ */ jsx("style", { children: `
                .ql-container.ql-snow {
                    border: none !important;
                    font-size: 14px;
                    min-height: 200px;
                }
                .ql-toolbar.ql-snow {
                    border: none !important;
                    border-bottom: 1px solid hsl(var(--border)) !important;
                    border-top-left-radius: 0.375rem;
                    border-top-right-radius: 0.375rem;
                    background: hsl(var(--muted) / 0.5);
                }
                .ql-editor {
                    min-height: 200px;
                }
                .ql-editor.ql-blank::before {
                    color: hsl(var(--muted-foreground));
                    font-style: normal;
                }
            ` })
  ] });
};
export {
  ProductImageUploader as P,
  RichTextEditor as R,
  VariantBuilder as V
};
