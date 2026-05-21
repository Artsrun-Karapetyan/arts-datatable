import { jsx as e, jsxs as d, Fragment as Be } from "react/jsx-runtime";
import vt from "@mui/icons-material/ExpandLess";
import It from "@mui/icons-material/ExpandMore";
import _t from "@mui/icons-material/ErrorOutlineOutlined";
import kt from "@mui/icons-material/Inbox";
import { Typography as W, Button as U, Popover as ei, Box as f, Stack as j, IconButton as Z, Tooltip as Ye, Menu as Pt, MenuItem as Tt, ListItemIcon as ti, ListItemText as At, TableBody as Ce, TableRow as J, TableCell as V, Skeleton as $, Alert as Dt, Checkbox as Ue, Collapse as ii, Autocomplete as mt, TextField as ze, InputAdornment as ni, TablePagination as oi, CircularProgress as ft, useTheme as ri, useMediaQuery as li, Paper as si, alpha as Se, TableContainer as ai, LinearProgress as ut, Table as ci, TableHead as di, TableSortLabel as xt, Grid as we, Card as bt, Divider as Me } from "@mui/material";
import { flexRender as se, useReactTable as pi, getCoreRowModel as gi } from "@tanstack/react-table";
import { useState as T, Fragment as hi, useMemo as B, useEffect as Y, useRef as mi } from "react";
import fi from "@mui/icons-material/MoreVert";
import ui from "@mui/icons-material/Clear";
import yt from "@mui/icons-material/Delete";
import xi from "@mui/icons-material/FilterAlt";
import bi from "@mui/icons-material/Search";
import { AdapterDayjs as yi } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker as Le } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider as Ci } from "@mui/x-date-pickers/LocalizationProvider";
import Oe from "dayjs";
import "dayjs/locale/hy-am";
import Si from "@mui/icons-material/Add";
import wi from "@mui/icons-material/ArrowBack";
import zi from "@mui/icons-material/ArrowForward";
import Ct from "@mui/icons-material/Download";
import vi from "@mui/icons-material/GridView";
import Ii from "@mui/icons-material/ViewColumn";
import _i from "@mui/icons-material/ViewList";
const ki = ({ text: t, limit: i = 100 }) => {
  const [a, r] = T(null);
  if (!t || t.length <= i)
    return /* @__PURE__ */ e(W, { variant: "body2", children: t });
  const c = (w) => {
    r(w.currentTarget);
  }, l = () => {
    r(null);
  }, g = !!a, C = `${t.slice(0, i)}...`;
  return /* @__PURE__ */ d(W, { variant: "body2", component: "span", children: [
    C,
    " ",
    /* @__PURE__ */ e(
      U,
      {
        size: "small",
        onClick: c,
        sx: {
          p: 0,
          minWidth: 0,
          fontSize: "inherit",
          fontWeight: 600,
          textTransform: "none",
          verticalAlign: "baseline",
          ml: 0.5,
          color: "primary.main",
          "&:hover": {
            bgcolor: "transparent",
            textDecoration: "underline"
          }
        },
        children: "Տեսնել ավելին"
      }
    ),
    /* @__PURE__ */ e(
      ei,
      {
        open: g,
        anchorEl: a,
        onClose: l,
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "left"
        },
        transformOrigin: {
          vertical: "top",
          horizontal: "left"
        },
        slotProps: {
          paper: {
            sx: {
              p: 2,
              maxWidth: 380,
              minWidth: 260,
              borderRadius: "12px",
              overflow: "visible",
              border: "1px solid",
              borderColor: "divider",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
              mt: 1.5,
              "&::before": {
                content: '""',
                display: "block",
                position: "absolute",
                top: 0,
                left: 24,
                width: 12,
                height: 12,
                bgcolor: "background.paper",
                transform: "translateY(-50%) rotate(45deg)",
                borderTop: "1px solid",
                borderLeft: "1px solid",
                borderColor: "divider",
                zIndex: 0
              }
            }
          }
        },
        children: /* @__PURE__ */ d(f, { sx: { position: "relative", zIndex: 1 }, children: [
          /* @__PURE__ */ e(
            W,
            {
              variant: "body2",
              sx: {
                color: "text.primary",
                lineHeight: 1.6,
                wordBreak: "break-word",
                fontSize: "13.5px"
              },
              children: t
            }
          ),
          /* @__PURE__ */ e(f, { sx: { display: "flex", justifyContent: "flex-end", mt: 1.5 }, children: /* @__PURE__ */ e(
            U,
            {
              size: "small",
              onClick: l,
              sx: {
                fontSize: "12px",
                fontWeight: 600,
                textTransform: "none",
                color: "text.secondary",
                px: 1.5,
                py: 0.5,
                borderRadius: "6px",
                "&:hover": {
                  bgcolor: "action.hover",
                  color: "text.primary"
                }
              },
              children: "Փակել"
            }
          ) })
        ] })
      }
    )
  ] });
}, Rt = ({ row: t, actions: i }) => {
  const [a, r] = T(null), c = i.filter((l) => !l.hidden);
  return c.length ? c.length <= 2 ? /* @__PURE__ */ e(j, { direction: "row", spacing: 0.5, sx: { display: "inline-flex", verticalAlign: "middle", justifyContent: "flex-end" }, children: c.map((l) => {
    const g = l.icon ? /* @__PURE__ */ e(
      Z,
      {
        size: "small",
        color: l.color ?? "default",
        disabled: l.disabled,
        onClick: () => l.onClick(t),
        sx: {
          p: 0.5,
          "&:hover": {
            bgcolor: "action.hover"
          }
        },
        children: l.icon
      }
    ) : /* @__PURE__ */ e(
      U,
      {
        size: "small",
        variant: "outlined",
        color: l.color ?? "primary",
        disabled: l.disabled,
        onClick: () => l.onClick(t),
        sx: {
          fontSize: "12px",
          fontWeight: 600,
          textTransform: "none",
          py: 0.25,
          px: 1,
          minWidth: 0,
          borderRadius: "6px"
        },
        children: l.label
      }
    );
    return /* @__PURE__ */ e(Ye, { title: l.label, arrow: !0, placement: "top", children: /* @__PURE__ */ e("span", { children: g }) }, l.label);
  }) }) : /* @__PURE__ */ d(Be, { children: [
    /* @__PURE__ */ e(Z, { size: "small", onClick: (l) => r(l.currentTarget), children: /* @__PURE__ */ e(fi, { fontSize: "small" }) }),
    /* @__PURE__ */ e(Pt, { anchorEl: a, open: !!a, onClose: () => r(null), children: c.map((l) => /* @__PURE__ */ d(
      Tt,
      {
        disabled: l.disabled,
        onClick: () => {
          r(null), l.onClick(t);
        },
        children: [
          l.icon ? /* @__PURE__ */ e(ti, { children: l.icon }) : null,
          /* @__PURE__ */ e(At, { primary: l.label })
        ]
      },
      l.label
    )) })
  ] }) : null;
}, Pi = ({
  table: t,
  rows: i,
  totalRowCount: a,
  topSpacerHeight: r = 0,
  bottomSpacerHeight: c = 0,
  columnCount: l,
  loading: g,
  error: C,
  emptyText: w,
  errorText: h,
  rowActions: v,
  enableRowSelection: z,
  renderExpandedContent: A,
  expandedRowIds: P,
  onToggleExpandedRow: s,
  getColumnPinStyles: u,
  getColumnSizeStyles: k
}) => {
  const b = i ?? t.getRowModel().rows, p = a ?? t.getRowModel().rows.length;
  return g ? /* @__PURE__ */ e(Ce, { children: Array.from({ length: 8 }).map((m, S) => /* @__PURE__ */ e(J, { children: Array.from({ length: l }).map((M, G) => /* @__PURE__ */ e(V, { children: /* @__PURE__ */ e($, { height: 28 }) }, G)) }, S)) }) : C ? /* @__PURE__ */ e(Ce, { children: /* @__PURE__ */ e(J, { children: /* @__PURE__ */ e(V, { colSpan: l, children: /* @__PURE__ */ e(Dt, { severity: "error", icon: /* @__PURE__ */ e(_t, {}), children: h }) }) }) }) : p ? /* @__PURE__ */ d(Ce, { children: [
    r > 0 ? /* @__PURE__ */ e(J, { children: /* @__PURE__ */ e(V, { colSpan: l, sx: { p: 0, border: 0, height: r } }) }) : null,
    b.map((m) => /* @__PURE__ */ d(hi, { children: [
      /* @__PURE__ */ d(J, { hover: !0, selected: m.getIsSelected(), children: [
        z ? /* @__PURE__ */ e(
          V,
          {
            padding: "checkbox",
            sx: [
              u("__selection__", { isSelection: !0 }),
              {
                width: 52,
                minWidth: 52,
                maxWidth: 52
              }
            ],
            children: /* @__PURE__ */ e(Ue, { size: "small", checked: m.getIsSelected(), disabled: !m.getCanSelect(), onChange: m.getToggleSelectedHandler() })
          }
        ) : null,
        m.getVisibleCells().map((S, M) => {
          if (S.column.id === "__actions__")
            return /* @__PURE__ */ e(
              V,
              {
                align: "right",
                sx: [
                  u(S.column.id),
                  k(S.column),
                  {
                    whiteSpace: "nowrap"
                  }
                ],
                children: /* @__PURE__ */ e(f, { sx: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.5 }, children: v ? /* @__PURE__ */ e(Rt, { row: m, actions: v(m) }) : null })
              },
              S.id
            );
          const G = M === 0;
          return /* @__PURE__ */ e(
            V,
            {
              sx: [u(S.column.id), k(S.column)],
              children: /* @__PURE__ */ d(f, { sx: { display: "flex", alignItems: "center", gap: 0.5, minWidth: 0 }, children: [
                A && G ? /* @__PURE__ */ e(Z, { size: "small", onClick: () => s(m.id), children: P.includes(m.id) ? /* @__PURE__ */ e(vt, { fontSize: "small" }) : /* @__PURE__ */ e(It, { fontSize: "small" }) }) : null,
                /* @__PURE__ */ e(f, { sx: { minWidth: 0, flex: 1 }, children: se(S.column.columnDef.cell, S.getContext()) })
              ] })
            },
            S.id
          );
        })
      ] }),
      A ? /* @__PURE__ */ e(J, { children: /* @__PURE__ */ e(V, { colSpan: l, sx: { p: 0, borderBottom: P.includes(m.id) ? void 0 : 0 }, children: /* @__PURE__ */ e(ii, { in: P.includes(m.id), timeout: "auto", unmountOnExit: !0, children: /* @__PURE__ */ e(f, { sx: { px: 2, py: 2.5, bgcolor: "grey.50" }, children: A(m) }) }) }) }) : null
    ] }, m.id)),
    c > 0 ? /* @__PURE__ */ e(J, { children: /* @__PURE__ */ e(V, { colSpan: l, sx: { p: 0, border: 0, height: c } }) }) : null
  ] }) : /* @__PURE__ */ e(Ce, { children: /* @__PURE__ */ e(J, { children: /* @__PURE__ */ e(V, { colSpan: l, children: /* @__PURE__ */ d(f, { sx: { py: 8, display: "flex", flexDirection: "column", alignItems: "center", gap: 1, color: "text.secondary" }, children: [
    /* @__PURE__ */ e(kt, {}),
    /* @__PURE__ */ e(W, { variant: "body2", children: w })
  ] }) }) }) });
}, $e = (t, i) => t.reduce((a, r) => {
  const c = i[r.slug];
  return r.type === "multi_select" ? (a[r.slug] = Array.isArray(c) ? c : [], a) : r.type === "date_range" ? (a[r.slug] = typeof c == "object" && c !== null && !Array.isArray(c) ? c : { from: "", to: "" }, a) : (a[r.slug] = c ?? "", a);
}, {}), Ti = (t) => t == null || t === "" ? !0 : Array.isArray(t) ? t.length === 0 : typeof t == "object" ? !t.from && !t.to : !1, St = (t, i) => JSON.stringify(t) === JSON.stringify(i), Ai = ({
  filters: t,
  query: i,
  filterDebounceMs: a,
  filterMode: r = "immediate",
  onQueryChange: c
}) => {
  const [l, g] = T(() => $e(t, i.filters)), C = B(() => t.filter((s) => s.type === "text").map((s) => s.slug), [t]);
  Y(() => {
    const s = $e(t, i.filters);
    g((u) => St(u, s) ? u : s);
  }, [t, i.filters]), Y(() => {
    if (r === "submit")
      return;
    const s = C.reduce((b, p) => (b[p] = l[p], b), {}), u = C.reduce((b, p) => (b[p] = i.filters[p] ?? "", b), {});
    if (St(s, u))
      return;
    const k = window.setTimeout(() => {
      c({
        ...i,
        page: 1,
        filters: {
          ...i.filters,
          ...s
        }
      });
    }, a);
    return () => window.clearTimeout(k);
  }, [a, r, l, c, i, C]);
  const w = B(
    () => Object.values(r === "submit" ? l : i.filters).filter((s) => !Ti(s)).length,
    [r, l, i.filters]
  );
  if (!t.length)
    return null;
  const h = (s) => s ? {
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "primary.main",
        borderWidth: "1.5px"
      },
      "&:hover fieldset": {
        borderColor: "primary.main"
      },
      "&.Mui-focused fieldset": {
        borderColor: "primary.main",
        borderWidth: "2px"
      }
    },
    "& .MuiInputLabel-root": {
      color: "primary.main",
      fontWeight: 500
    }
  } : {}, v = (s, u) => {
    const k = {
      ...i.filters,
      [s]: u
    };
    c({
      ...i,
      page: 1,
      filters: k
    });
  }, z = (s, u) => {
    g((k) => ({
      ...k,
      [s]: u
    }));
  }, A = () => {
    const s = $e(t, {});
    g(s), c({
      ...i,
      page: 1,
      filters: {}
    });
  }, P = () => {
    c({
      ...i,
      page: 1,
      filters: l
    });
  };
  return /* @__PURE__ */ e(Ci, { dateAdapter: yi, adapterLocale: "hy-am", children: /* @__PURE__ */ d(
    f,
    {
      sx: {
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(4, minmax(0, 1fr))"
        },
        gap: 1.5,
        pt: 0.5,
        px: 0,
        pb: 0
      },
      children: [
        t.map((s) => {
          const u = r === "submit" ? l[s.slug] : i.filters[s.slug];
          if (s.type === "date") {
            const b = typeof u == "string" && u ? Oe(u) : null;
            return /* @__PURE__ */ e(
              Le,
              {
                label: s.label,
                value: b,
                format: "DD/MM/YYYY",
                onChange: (p) => {
                  const m = p?.isValid() ? p.format("YYYY-MM-DD") : "";
                  r === "submit" ? z(s.slug, m) : v(s.slug, m);
                },
                sx: h(!!b),
                slotProps: {
                  field: {
                    clearable: !0
                  },
                  textField: {
                    size: "small",
                    fullWidth: !0
                  }
                }
              },
              s.slug
            );
          }
          if (s.type === "date_range") {
            const b = typeof u == "object" && u !== null && !Array.isArray(u) ? u : { from: "", to: "" };
            return /* @__PURE__ */ d(j, { direction: "row", spacing: 1, children: [
              /* @__PURE__ */ e(
                Le,
                {
                  label: `${s.label} / Սկիզբ`,
                  value: b.from ? Oe(b.from) : null,
                  format: "DD/MM/YYYY",
                  onChange: (p) => {
                    const m = p?.isValid() ? p.format("YYYY-MM-DD") : "", S = { ...b, from: m };
                    r === "submit" ? z(s.slug, S) : v(s.slug, S);
                  },
                  sx: h(!!b.from),
                  slotProps: {
                    textField: {
                      size: "small",
                      fullWidth: !0
                    }
                  }
                }
              ),
              /* @__PURE__ */ e(
                Le,
                {
                  label: `${s.label} / Վերջ`,
                  value: b.to ? Oe(b.to) : null,
                  format: "DD/MM/YYYY",
                  onChange: (p) => {
                    const m = p?.isValid() ? p.format("YYYY-MM-DD") : "", S = { ...b, to: m };
                    r === "submit" ? z(s.slug, S) : v(s.slug, S);
                  },
                  sx: h(!!b.to),
                  slotProps: {
                    textField: {
                      size: "small",
                      fullWidth: !0
                    }
                  }
                }
              )
            ] }, s.slug);
          }
          if (s.type === "select") {
            const b = s.options?.find((p) => String(p.value) === String(u ?? "")) ?? null;
            return /* @__PURE__ */ e(
              mt,
              {
                size: "small",
                options: s.options ?? [],
                value: b,
                getOptionLabel: (p) => p.label,
                isOptionEqualToValue: (p, m) => String(p.value) === String(m.value),
                onChange: (p, m) => {
                  const S = m ? String(m.value) : "";
                  r === "submit" ? z(s.slug, S) : v(s.slug, S);
                },
                sx: h(!!b),
                renderInput: (p) => /* @__PURE__ */ e(ze, { ...p, label: s.label })
              },
              s.slug
            );
          }
          if (s.type === "multi_select") {
            const b = (Array.isArray(u) ? u : []).map(
              (p) => s.options?.find((m) => String(m.value) === String(p))
            ).filter(Boolean);
            return /* @__PURE__ */ e(
              mt,
              {
                multiple: !0,
                size: "small",
                options: s.options ?? [],
                value: b,
                getOptionLabel: (p) => p.label,
                isOptionEqualToValue: (p, m) => String(p.value) === String(m.value),
                onChange: (p, m) => {
                  const S = m.map((M) => String(M.value));
                  r === "submit" ? z(s.slug, S) : v(s.slug, S);
                },
                sx: h(b.length > 0),
                renderInput: (p) => /* @__PURE__ */ e(ze, { ...p, label: s.label })
              },
              s.slug
            );
          }
          const k = typeof u == "string" ? u : "";
          return /* @__PURE__ */ e(
            ze,
            {
              size: "small",
              label: s.label,
              value: k,
              onChange: (b) => {
                const p = b.target.value;
                z(s.slug, p);
              },
              sx: h(!!k),
              slotProps: {
                input: {
                  endAdornment: k ? /* @__PURE__ */ e(ni, { position: "end", children: /* @__PURE__ */ e(
                    Z,
                    {
                      size: "small",
                      onClick: () => z(s.slug, ""),
                      edge: "end",
                      sx: { p: 0.25, mr: -0.5 },
                      children: /* @__PURE__ */ e(ui, { fontSize: "small" })
                    }
                  ) }) : null
                }
              }
            },
            s.slug
          );
        }),
        /* @__PURE__ */ d(
          f,
          {
            sx: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gridColumn: { xs: "1", sm: "1 / -1" },
              mt: 1.25,
              flexWrap: "wrap",
              gap: 1.5
            },
            children: [
              /* @__PURE__ */ d(
                f,
                {
                  sx: {
                    display: "flex",
                    alignItems: "center",
                    gap: 0.75,
                    px: 1.5,
                    py: 0.5,
                    borderRadius: "6px",
                    bgcolor: w > 0 ? "primary.50" : "grey.100",
                    border: "1px solid",
                    borderColor: w > 0 ? "primary.100" : "grey.200",
                    color: w > 0 ? "primary.700" : "text.secondary",
                    fontSize: "12.5px",
                    fontWeight: 600
                  },
                  children: [
                    /* @__PURE__ */ e(xi, { sx: { fontSize: 16 } }),
                    /* @__PURE__ */ d("span", { children: [
                      w,
                      " Ակտիվ"
                    ] })
                  ]
                }
              ),
              r === "submit" ? /* @__PURE__ */ d(f, { sx: { display: "flex", gap: 1.5 }, children: [
                /* @__PURE__ */ e(U, { variant: "outlined", color: "error", startIcon: /* @__PURE__ */ e(yt, {}), onClick: A, disabled: w === 0, children: "Մաքրել" }),
                /* @__PURE__ */ e(U, { variant: "contained", color: "primary", startIcon: /* @__PURE__ */ e(bi, {}), onClick: P, children: "Որոնել" })
              ] }) : /* @__PURE__ */ e(U, { variant: "outlined", color: "error", startIcon: /* @__PURE__ */ e(yt, {}), onClick: A, disabled: w === 0, children: "Մաքրել" })
            ]
          }
        )
      ]
    }
  ) });
}, Di = ({ query: t, rowCount: i, onQueryChange: a }) => /* @__PURE__ */ e(
  oi,
  {
    component: "div",
    count: i,
    page: Math.max(t.page - 1, 0),
    rowsPerPage: t.limit,
    rowsPerPageOptions: [10, 25, 50, 100],
    labelRowsPerPage: "Տողեր մեկ էջում՝",
    labelDisplayedRows: ({ from: r, to: c, count: l }) => `${r}–${c} / ${l !== -1 ? l : `ավելին քան ${c}`}`,
    onPageChange: (r, c) => {
      a({
        ...t,
        page: c + 1
      });
    },
    onRowsPerPageChange: (r) => {
      a({
        ...t,
        page: 1,
        limit: Number(r.target.value)
      });
    }
  }
), wt = (t) => {
  const a = (t == null ? "" : String(t)).replace(/"/g, '""');
  return /[",\n]/.test(a) ? `"${a}"` : a;
}, Ri = (t, i) => typeof t.header == "string" ? t.header : i, Vi = (t, i, a) => {
  if (t.exportValue)
    return t.exportValue(i);
  const r = i, c = t.key ?? t.accessorKey ?? a;
  return r[c];
}, Wi = (t, i) => {
  const a = t.getVisibleLeafColumns().filter((h) => h.id !== "__actions__").map((h) => ({
    id: h.id,
    columnDef: h.columnDef
  })), r = a.map(({ id: h, columnDef: v }) => wt(Ri(v, h))), c = t.getRowModel().rows.map(
    (h) => a.map(({ id: v, columnDef: z }) => wt(Vi(z, h.original, v))).join(",")
  ), l = [r.join(","), ...c].join(`
`), g = new Blob([`\uFEFF${l}`], { type: "text/csv;charset=utf-8;" }), C = URL.createObjectURL(g), w = document.createElement("a");
  w.href = C, w.download = i.endsWith(".csv") ? i : `${i}.csv`, document.body.appendChild(w), w.click(), document.body.removeChild(w), URL.revokeObjectURL(C);
}, Vt = 1400, Hi = 210 / 297, Ei = Math.floor(Vt * Hi), Wt = 24, je = 8, Fi = "Տվյալ չկա", Ge = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"), Mi = (t, i) => typeof t.header == "string" ? t.header : i, Li = (t, i, a) => {
  if (t.exportValue)
    return t.exportValue(i);
  const r = i, c = t.key ?? t.accessorKey ?? a;
  return r[c];
}, Ht = () => {
  const t = document.createElement("div");
  return t.style.position = "fixed", t.style.left = "-10000px", t.style.top = "0", t.style.width = `${Vt}px`, t.style.padding = `${Wt}px`, t.style.background = "#ffffff", t.style.color = "#111827", t.style.fontFamily = "Arial, sans-serif", t.style.boxSizing = "border-box", t;
}, Oi = (t) => t.map(
  ({ id: i, columnDef: a }) => `<th style="padding:12px 14px;border-bottom:1px solid #d9dde5;background:#f7f8fa;text-align:left;font-size:13px;font-weight:700;word-break:break-word;">${Ge(
    Mi(a, i)
  )}</th>`
).join(""), $i = (t, i) => t.map((a) => `<tr>${i.map(({ id: c, columnDef: l }) => {
  const g = Li(l, a, c);
  return `<td style="padding:12px 14px;border-bottom:1px solid #eceff3;vertical-align:top;font-size:12px;line-height:1.45;word-break:break-word;">${Ge(
    g == null || g === "" ? Fi : g
  )}</td>`;
}).join("")}</tr>`).join(""), Et = (t, i, a, r) => `
    ${t ? `<div data-pdf-title="true" style="font-size:20px;font-weight:700;margin-bottom:16px;">${Ge(t)}</div>` : ""}
    <table style="width:100%;border-collapse:collapse;table-layout:fixed;">
      <thead>
        <tr>${i}</tr>
      </thead>
      <tbody>
        ${$i(a, r)}
      </tbody>
    </table>
  `, ji = (t, i, a) => {
  const r = t.getRowModel().rows.map((g) => g.original), c = Oi(a), l = Ht();
  l.innerHTML = Et(i, c, r, a), document.body.appendChild(l);
  try {
    const g = l.querySelector('[data-pdf-title="true"]')?.offsetHeight ?? 0, C = l.querySelector("thead")?.offsetHeight ?? 0, w = Array.from(l.querySelectorAll("tbody tr")).map((P) => P.offsetHeight), h = Ei - Wt * 2 - g - 16 - C - 8, v = [];
    let z = [], A = 0;
    return r.forEach((P, s) => {
      const u = w[s] ?? 0, k = A + u;
      if (z.length > 0 && k > h) {
        v.push(z), z = [P], A = u;
        return;
      }
      z.push(P), A = k;
    }), z.length > 0 && v.push(z), { chunks: v, headerHtml: c };
  } finally {
    document.body.removeChild(l);
  }
}, Yi = async (t, i, a) => {
  const [{ default: r }, { default: c }] = await Promise.all([import("./html2canvas.esm-BWVIUcAF.js"), import("./jspdf.es.min-f8XUECzf.js").then((h) => h.j)]), l = t.getVisibleLeafColumns().filter((h) => h.id !== "__actions__").map((h) => ({
    id: h.id,
    columnDef: h.columnDef
  })), { chunks: g, headerHtml: C } = ji(t, a, l), w = new c({
    orientation: "landscape",
    unit: "mm",
    format: "a4"
  });
  for (let h = 0; h < g.length; h += 1) {
    const v = Ht();
    v.innerHTML = Et(a, C, g[h], l), document.body.appendChild(v);
    try {
      const z = await r(v, {
        scale: 2,
        backgroundColor: "#ffffff"
      }), P = w.internal.pageSize.getWidth() - je * 2, s = z.height * P / z.width;
      h > 0 && w.addPage(), w.addImage(z.toDataURL("image/png"), "PNG", je, je, P, s);
    } finally {
      document.body.removeChild(v);
    }
  }
  w.save(i.endsWith(".pdf") ? i : `${i}.pdf`);
}, Bi = ({
  table: t,
  title: i,
  access: a,
  query: r,
  viewMode: c,
  onViewModeChange: l,
  onQueryChange: g,
  onMoveColumn: C,
  actions: w,
  enableCsvExport: h,
  csvFileName: v,
  enablePdfExport: z,
  pdfFileName: A,
  enableColumnVisibility: P,
  enableColumnResize: s,
  enableColumnReorder: u,
  enableDensity: k,
  enableGlobalSearch: b,
  searchPlaceholder: p
}) => {
  const [m, S] = T(null), [M, G] = T(!1), [ae, L] = T(!1), O = w.filter((y) => !y.hidden), E = ae || M, ce = B(
    () => t.getAllLeafColumns().filter((y) => y.id !== "__actions__" && y.columnDef.display !== "exclude"),
    [t]
  );
  return /* @__PURE__ */ e(f, { sx: { px: 2, pt: 1.75, pb: 1.25 }, children: /* @__PURE__ */ d(f, { sx: { display: "flex", alignItems: { xs: "flex-start", sm: "center" }, justifyContent: "space-between", gap: 2 }, children: [
    /* @__PURE__ */ d(f, { sx: { display: "flex", flexDirection: "column", gap: 1, minWidth: 0, flex: 1 }, children: [
      i ? /* @__PURE__ */ e(
        W,
        {
          variant: "subtitle1",
          sx: { fontSize: 17, fontWeight: 700, lineHeight: 1.35, color: "text.primary", overflow: "hidden", textOverflow: "ellipsis" },
          children: i
        }
      ) : null,
      b ? /* @__PURE__ */ e(
        ze,
        {
          size: "small",
          placeholder: p,
          value: String(r.filters.search ?? ""),
          onChange: (y) => {
            g({
              ...r,
              page: 1,
              filters: {
                ...r.filters,
                search: y.target.value
              }
            });
          },
          sx: { width: { xs: "100%", sm: 320 }, maxWidth: "100%" }
        }
      ) : null
    ] }),
    /* @__PURE__ */ d(f, { sx: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.75, flexShrink: 0, flexWrap: "wrap" }, children: [
      O.map((y) => /* @__PURE__ */ e(
        U,
        {
          size: "small",
          variant: y.variant ?? "contained",
          color: y.color ?? "primary",
          startIcon: y.icon ?? /* @__PURE__ */ e(Si, {}),
          disabled: y.disabled,
          onClick: () => y.onClick(a),
          children: y.label
        },
        y.label
      )),
      h ? /* @__PURE__ */ e(
        U,
        {
          size: "small",
          variant: "outlined",
          color: "inherit",
          startIcon: ae ? /* @__PURE__ */ e(ft, { size: 14, color: "inherit" }) : /* @__PURE__ */ e(Ct, { fontSize: "small" }),
          disabled: E,
          onClick: () => {
            try {
              L(!0), Wi(t, v);
            } finally {
              L(!1);
            }
          },
          children: "CSV"
        }
      ) : null,
      z ? /* @__PURE__ */ e(
        U,
        {
          size: "small",
          variant: "outlined",
          color: "inherit",
          startIcon: M ? /* @__PURE__ */ e(ft, { size: 14, color: "inherit" }) : /* @__PURE__ */ e(Ct, { fontSize: "small" }),
          disabled: E,
          onClick: async () => {
            try {
              G(!0), await Yi(t, A, i);
            } finally {
              G(!1);
            }
          },
          children: "PDF"
        }
      ) : null,
      k || P ? /* @__PURE__ */ d(
        f,
        {
          sx: {
            display: "flex",
            alignItems: "center",
            gap: 0.25,
            px: 0.5,
            py: 0.25,
            borderRadius: 1.5,
            bgcolor: "grey.50",
            border: "1px solid",
            borderColor: "divider"
          },
          children: [
            k ? /* @__PURE__ */ e(Ye, { title: c === "table" ? "Քարտերի տեսք" : "Աղյուսակի տեսք", children: /* @__PURE__ */ e(Z, { size: "small", onClick: () => l(c === "table" ? "grid" : "table"), children: c === "table" ? /* @__PURE__ */ e(vi, { fontSize: "small" }) : /* @__PURE__ */ e(_i, { fontSize: "small" }) }) }) : null,
            P ? /* @__PURE__ */ d(Be, { children: [
              /* @__PURE__ */ e(Ye, { title: "Սյուներ", children: /* @__PURE__ */ e(Z, { size: "small", onClick: (y) => S(y.currentTarget), children: /* @__PURE__ */ e(Ii, { fontSize: "small" }) }) }),
              /* @__PURE__ */ e(Pt, { anchorEl: m, open: !!m, onClose: () => S(null), children: ce.map((y, de) => {
                const ve = u && de > 0, pe = u && de < ce.length - 1;
                return /* @__PURE__ */ d(Tt, { disableRipple: !0, sx: { gap: 1 }, children: [
                  /* @__PURE__ */ e(Ue, { size: "small", checked: y.getIsVisible(), onChange: y.getToggleVisibilityHandler() }),
                  /* @__PURE__ */ e(
                    At,
                    {
                      primary: String(y.columnDef.header ?? y.id),
                      secondary: s ? `${Math.round(y.getSize())}px` : void 0
                    }
                  ),
                  u ? /* @__PURE__ */ d(f, { sx: { display: "flex", alignItems: "center", gap: 0.25 }, children: [
                    /* @__PURE__ */ e(
                      Z,
                      {
                        size: "small",
                        disabled: !ve,
                        onClick: (ee) => {
                          ee.stopPropagation(), C(y.id, "left");
                        },
                        children: /* @__PURE__ */ e(wi, { fontSize: "inherit" })
                      }
                    ),
                    /* @__PURE__ */ e(
                      Z,
                      {
                        size: "small",
                        disabled: !pe,
                        onClick: (ee) => {
                          ee.stopPropagation(), C(y.id, "right");
                        },
                        children: /* @__PURE__ */ e(zi, { fontSize: "inherit" })
                      }
                    )
                  ] }) : null
                ] }, y.id);
              }) })
            ] }) : null
          ]
        }
      ) : null
    ] })
  ] }) });
}, q = {
  page: 1,
  limit: 50
}, H = (t, i) => `${t}_${i}`, Ui = (t) => typeof t == "object" ? JSON.stringify(t) : String(t), Gi = (t) => {
  if (t.startsWith("[") && t.endsWith("]") || t.startsWith("{") && t.endsWith("}"))
    try {
      return JSON.parse(t);
    } catch {
      return t;
    }
  return t;
}, zt = (t, i) => {
  if (typeof window > "u")
    return {
      page: i?.page ?? q.page,
      limit: i?.limit ?? q.limit,
      sort: i?.sort,
      filters: i?.filters ?? {}
    };
  const a = new URLSearchParams(window.location.search), r = { ...i?.filters ?? {} }, c = H(t, "filter_");
  a.forEach((g, C) => {
    C.startsWith(c) && (r[C.slice(c.length)] = Gi(g));
  });
  const l = a.get(H(t, "sort"));
  return {
    page: Number(a.get(H(t, "page")) ?? i?.page ?? q.page),
    limit: Number(a.get(H(t, "limit")) ?? i?.limit ?? q.limit),
    sort: l ? {
      field: l.startsWith("-") ? l.slice(1) : l,
      direction: l.startsWith("-") ? "desc" : "asc"
    } : i?.sort,
    filters: r
  };
}, Ni = (t, i, a) => {
  if (typeof window > "u")
    return;
  const r = new URL(window.location.href), c = H(t, "filter_");
  Array.from(r.searchParams.keys()).forEach((l) => {
    l.startsWith(`${t}_`) && r.searchParams.delete(l);
  }), r.searchParams.set(H(t, "page"), String(i.page)), r.searchParams.set(H(t, "limit"), String(i.limit)), r.searchParams.set(H(t, "view"), a), i.sort?.field && r.searchParams.set(H(t, "sort"), i.sort.direction === "desc" ? `-${i.sort.field}` : i.sort.field), Object.entries(i.filters).forEach(([l, g]) => {
    g != null && g !== "" && !(Array.isArray(g) && g.length === 0) && r.searchParams.set(`${c}${l}`, Ui(g));
  }), window.history.replaceState({}, "", r.toString());
}, wn = ({
  columns: t,
  response: i,
  rows: a,
  rowCount: r,
  filters: c,
  access: l,
  query: g,
  defaultQuery: C,
  onQueryChange: w,
  request: h,
  getRowId: v,
  loading: z = !1,
  error: A,
  title: P,
  emptyText: s = "Տվյալներ չկան",
  noDataText: u = "Տվյալ չկա",
  errorText: k = "Տվյալները բեռնել չհաջողվեց",
  searchPlaceholder: b = "Որոնել",
  filterDebounceMs: p = 400,
  filterMode: m = "immediate",
  enableCsvExport: S = !1,
  csvFileName: M = "export",
  enablePdfExport: G = !1,
  pdfFileName: ae = "export",
  enableUrlSync: L = !1,
  urlSyncKey: O = "table",
  enableRowSelection: E = !1,
  enableColumnVisibility: ce = !0,
  enableColumnResize: y = !0,
  enableColumnReorder: de = !0,
  enableDensity: ve = !0,
  enableFilters: pe = !0,
  enableGlobalSearch: ee = !1,
  enableVirtualization: Ft = !1,
  virtualRowHeight: ge = 56,
  stickyHeader: Ie = !0,
  renderExpandedContent: he,
  rowActions: te,
  toolbarActions: Mt,
  textTruncateLimit: Ne = 100
}) => {
  const me = ri(), _e = li(me.breakpoints.down("sm")), Xe = mi(null), ie = typeof window < "u" && L ? new URLSearchParams(window.location.search).get(H(O, "view")) : null, [Lt, Xi] = T("small"), [Q, ke] = T(() => ie === "table" || ie === "grid" ? ie : _e ? "grid" : "table"), [Je, Ot] = T(ie === "table" || ie === "grid"), [fe, $t] = T([]), [Ze, jt] = T(0), [Ke, Yt] = T(0), [Bt, Qe] = T(
    () => L ? zt(O, C) : {
      page: C?.page ?? q.page,
      limit: C?.limit ?? q.limit,
      sort: C?.sort,
      filters: C?.filters ?? {}
    }
  ), [Pe, Te] = T({
    response: void 0,
    loading: !!h,
    error: void 0
  });
  Y(() => {
    Je || ke(_e ? "grid" : "table");
  }, [_e, Je]);
  const D = g ?? Bt, ne = i ?? Pe.response, qe = z || Pe.loading, et = A ?? Pe.error, ue = ne?._payload ?? a ?? [], Ae = qe && ue.length === 0, De = qe && ue.length > 0, tt = ne?._meta?.total ?? r ?? ue.length, it = ne?._filters ?? c ?? [], Re = ne?._access ?? l, oe = Re?.colors, nt = pe && it.length > 0, Ut = !(h && !ne && !l), Gt = (n) => {
    Ot(!0), ke(n);
  }, xe = (n) => {
    g || Qe(n), w?.(n);
  }, ot = (n) => {
    $t((o) => o.includes(n) ? o.filter((x) => x !== n) : [...o, n]);
  }, rt = B(
    () => D.sort ? [{ id: D.sort.field, desc: D.sort.direction === "desc" }] : [],
    [D.sort]
  ), re = B(() => {
    const n = t.map((o) => {
      const x = o.key ?? o.accessorKey, R = {
        ...o,
        id: o.sortField ?? o.id ?? x,
        size: o.size ?? 180,
        minSize: o.minSize ?? 120,
        maxSize: o.maxSize ?? 520,
        enableSorting: o.sort === !0 || o.sortable === !0,
        enableResizing: o.enableResizing ?? !0,
        cell: (_) => {
          const I = typeof o.cell == "function" ? o.cell(_) : o.cell !== void 0 ? o.cell : _.getValue();
          return I == null || I === "" ? /* @__PURE__ */ e(W, { component: "span", variant: "body2", sx: { color: "text.disabled" }, children: u }) : typeof I == "string" ? /* @__PURE__ */ e(ki, { text: I, limit: Ne }) : I;
        }
      };
      return x ? {
        ...R,
        accessorKey: x
      } : R;
    });
    return te ? [
      ...n,
      {
        id: "__actions__",
        header: "",
        size: 72,
        minSize: 72,
        maxSize: 72,
        enableSorting: !1,
        enableHiding: !1,
        enableResizing: !1
      }
    ] : n;
  }, [t, u, te, Ne]), Ve = B(() => {
    const n = {};
    return re.forEach((o) => {
      const x = o.id;
      x && (n[String(x)] = o.display !== !1 && o.display !== "exclude");
    }), n;
  }, [re]), be = B(() => re.map((n) => String(n.id)).filter(Boolean), [re]), [We, lt] = T(Ve), [He, Ee] = T(be), [st, Nt] = T({});
  Y(() => {
    lt((n) => ({ ...Ve, ...n }));
  }, [Ve]), Y(() => {
    Ee((n) => {
      const o = n.filter((R) => be.includes(R)), x = be.filter((R) => !o.includes(R));
      return [...o, ...x];
    });
  }, [be]), Y(() => {
    if (!h || i)
      return;
    let n = !0;
    return Te((o) => ({
      ...o,
      loading: !0,
      error: void 0
    })), h(D).then((o) => {
      n && Te({
        response: o,
        loading: !1,
        error: void 0
      });
    }).catch((o) => {
      n && Te({
        response: void 0,
        loading: !1,
        error: o
      });
    }), () => {
      n = !1;
    };
  }, [D, h, i]), Y(() => {
    !L || g || Ni(O, D, Q);
  }, [D, L, g, O, Q]), Y(() => {
    if (!L || g || typeof window > "u")
      return;
    const n = () => {
      Qe(zt(O, C));
      const o = new URLSearchParams(window.location.search).get(H(O, "view"));
      (o === "table" || o === "grid") && ke(o);
    };
    return window.addEventListener("popstate", n), () => window.removeEventListener("popstate", n);
  }, [C, L, g, O]), Y(() => {
    const n = Xe.current;
    if (!n)
      return;
    const o = () => {
      Yt(n.clientHeight);
    };
    o();
    const x = typeof ResizeObserver < "u" ? new ResizeObserver(o) : null;
    return x?.observe(n), () => x?.disconnect();
  }, [Q, Ie]);
  const F = pi({
    data: ue,
    columns: re,
    state: {
      sorting: rt,
      pagination: {
        pageIndex: Math.max(D.page - 1, 0),
        pageSize: D.limit
      },
      columnVisibility: We,
      columnOrder: He,
      columnSizing: st
    },
    pageCount: Math.max(Math.ceil(tt / D.limit), 1),
    defaultColumn: {
      size: 180,
      minSize: 120,
      maxSize: 520
    },
    manualPagination: !0,
    manualSorting: !0,
    manualFiltering: !0,
    enableRowSelection: E,
    enableColumnResizing: y,
    columnResizeMode: "onChange",
    getCoreRowModel: gi(),
    getRowId: (n, o) => v ? v(n, o) : typeof n == "object" && n !== null && "id" in n ? String(n.id) : String(o),
    onSortingChange: (n) => {
      const x = (typeof n == "function" ? n(rt) : n)[0];
      xe({
        ...D,
        page: 1,
        sort: x ? { field: x.id, direction: x.desc ? "desc" : "asc" } : void 0
      });
    },
    onColumnVisibilityChange: lt,
    onColumnOrderChange: Ee,
    onColumnSizingChange: Nt
  }), N = F.getRowModel().rows, le = Ft && Q === "table" && fe.length === 0 && Ke > 0, at = 6, ct = le ? Math.max(Math.floor(Ze / ge) - at, 0) : 0, dt = le ? Math.min(N.length, Math.ceil((Ze + Ke) / ge) + at) : N.length, Xt = le ? N.slice(ct, dt) : N, Jt = le ? ct * ge : 0, Zt = le ? Math.max((N.length - dt) * ge, 0) : 0, Kt = F.getVisibleLeafColumns().length + (E ? 1 : 0), ye = B(() => {
    const n = F.getVisibleLeafColumns(), o = {}, x = {};
    let R = E ? 52 : 0, _ = 0;
    return n.forEach((I) => {
      const X = I.columnDef;
      (X.fixed === !0 || X.fixed === "left") && (o[I.id] = R, R += I.getSize());
    }), [...n].reverse().forEach((I) => {
      const X = I.columnDef;
      (I.id === "__actions__" || X.fixed === "right") && (x[I.id] = _, _ += I.getSize());
    }), { leftOffsets: o, rightOffsets: x };
  }, [E, F, st, We, He]), Fe = (n, o) => {
    const x = o?.isHeader ? "#f8f9fa" : "background.paper";
    return o?.isSelection ? {
      position: "sticky",
      left: 0,
      zIndex: o.isHeader ? 5 : 3,
      bgcolor: x
    } : n in ye.leftOffsets ? {
      position: "sticky",
      left: ye.leftOffsets[n],
      zIndex: o?.isHeader ? 5 : 2,
      bgcolor: x,
      boxShadow: "1px 0 0 #e5e7eb"
    } : n in ye.rightOffsets ? {
      position: "sticky",
      right: ye.rightOffsets[n],
      zIndex: o?.isHeader ? 5 : 2,
      bgcolor: x,
      boxShadow: "-1px 0 0 #e5e7eb"
    } : {};
  }, pt = (n) => ({
    width: n.getSize(),
    minWidth: n.getSize(),
    maxWidth: n.getSize()
  }), Qt = B(
    () => F.getAllLeafColumns().filter((n) => n.id !== "__actions__").map((n) => n.id),
    [F, He, We]
  );
  return /* @__PURE__ */ d(
    si,
    {
      elevation: 0,
      sx: {
        border: (n) => `1px solid ${Se(n.palette.common.black, 0.06)}`,
        overflow: "hidden",
        borderRadius: 2,
        boxShadow: "0 1px 2px rgba(16, 24, 40, 0.04)"
      },
      children: [
        /* @__PURE__ */ e(
          Bi,
          {
            table: F,
            title: P,
            access: Re,
            query: D,
            viewMode: Q,
            onViewModeChange: Gt,
            onQueryChange: xe,
            onMoveColumn: (n, o) => {
              Ee((x) => {
                const R = x.filter((qt) => Qt.includes(qt)), _ = R.indexOf(n);
                if (_ === -1)
                  return x;
                const I = o === "left" ? _ - 1 : _ + 1;
                if (I < 0 || I >= R.length)
                  return x;
                const X = R[I], K = [...x], gt = K.indexOf(n), ht = K.indexOf(X);
                return [K[gt], K[ht]] = [K[ht], K[gt]], K;
              });
            },
            actions: Ut ? Mt?.(Re) ?? [] : [],
            enableCsvExport: S,
            csvFileName: M,
            enablePdfExport: G,
            pdfFileName: ae,
            enableColumnVisibility: ce,
            enableColumnResize: y,
            enableColumnReorder: de,
            enableDensity: ve,
            enableGlobalSearch: ee,
            searchPlaceholder: b
          }
        ),
        nt || oe && oe.length > 0 ? /* @__PURE__ */ d(
          f,
          {
            sx: {
              mx: 2,
              mb: 2,
              px: 2,
              py: 1.75,
              borderRadius: 2,
              bgcolor: Se(me.palette.grey[50], 0.45),
              border: "1px solid",
              borderColor: Se(me.palette.common.black, 0.07),
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.65)"
            },
            children: [
              pe ? /* @__PURE__ */ e(
                Ai,
                {
                  filters: it,
                  query: D,
                  filterDebounceMs: p,
                  filterMode: m,
                  onQueryChange: xe
                }
              ) : null,
              oe && oe.length > 0 ? /* @__PURE__ */ d(f, { sx: { mt: nt ? 2 : 0 }, children: [
                /* @__PURE__ */ e(W, { variant: "caption", sx: { display: "block", mb: 1, px: 0.25, color: "text.secondary", fontWeight: 700, letterSpacing: 0.3 }, children: "Կարգավիճակների գույներ" }),
                /* @__PURE__ */ e(f, { sx: { display: "flex", flexWrap: "wrap", gap: 1 }, children: oe.map((n, o) => /* @__PURE__ */ d(
                  f,
                  {
                    sx: {
                      display: "flex",
                      alignItems: "center",
                      gap: 1.125,
                      px: 1.625,
                      py: 0.875,
                      borderRadius: 999,
                      bgcolor: "background.paper",
                      border: "1px solid",
                      borderColor: Se(me.palette.common.black, 0.08),
                      boxShadow: "0 1px 2px rgba(16, 24, 40, 0.04)"
                    },
                    children: [
                      /* @__PURE__ */ e(
                        f,
                        {
                          sx: {
                            width: 14,
                            height: 14,
                            borderRadius: "50%",
                            bgcolor: n.color,
                            flexShrink: 0,
                            boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)"
                          }
                        }
                      ),
                      /* @__PURE__ */ e(W, { variant: "body2", sx: { fontSize: 13.5, fontWeight: 500, color: "text.primary", lineHeight: 1.2 }, children: n.description })
                    ]
                  },
                  o
                )) })
              ] }) : null
            ]
          }
        ) : null,
        Q === "table" ? /* @__PURE__ */ d(
          ai,
          {
            ref: Xe,
            onScroll: (n) => jt(n.currentTarget.scrollTop),
            sx: { maxHeight: Ie ? 640 : void 0, position: "relative" },
            children: [
              De ? /* @__PURE__ */ e(
                ut,
                {
                  sx: {
                    position: "sticky",
                    top: 0,
                    zIndex: 6
                  }
                }
              ) : null,
              /* @__PURE__ */ d(ci, { stickyHeader: Ie, size: Lt, children: [
                /* @__PURE__ */ e(di, { children: F.getHeaderGroups().map((n) => /* @__PURE__ */ d(J, { children: [
                  E ? /* @__PURE__ */ e(
                    V,
                    {
                      padding: "checkbox",
                      sx: [
                        Fe("__selection__", { isHeader: !0, isSelection: !0 }),
                        {
                          bgcolor: "#f8f9fa",
                          borderBottom: "1px solid",
                          borderBottomColor: "#e5e7eb",
                          top: 0,
                          py: 1.5,
                          px: 0.5
                        }
                      ],
                      children: /* @__PURE__ */ e(xt, { disabled: !0 })
                    }
                  ) : null,
                  n.headers.map((o) => /* @__PURE__ */ e(
                    V,
                    {
                      sortDirection: o.column.getIsSorted() === !1 ? !1 : o.column.getIsSorted(),
                      sx: [
                        Fe(o.column.id, { isHeader: !0 }),
                        pt(o.column),
                        {
                          bgcolor: "#f8f9fa",
                          fontWeight: 700,
                          fontSize: "13px",
                          letterSpacing: "0.3px",
                          color: "text.primary",
                          borderBottom: "1px solid",
                          borderBottomColor: "#e5e7eb",
                          whiteSpace: "nowrap",
                          py: 1.5,
                          px: 1,
                          top: 0
                        }
                      ],
                      children: /* @__PURE__ */ d(f, { sx: { position: "relative", display: "flex", alignItems: "center", minWidth: 0 }, children: [
                        /* @__PURE__ */ e(f, { sx: { minWidth: 0, flex: 1, pr: y && o.column.getCanResize() ? 1 : 0 }, children: o.isPlaceholder ? null : /* @__PURE__ */ e(
                          xt,
                          {
                            active: !!o.column.getIsSorted(),
                            direction: o.column.getIsSorted() === "desc" ? "desc" : "asc",
                            disabled: !o.column.getCanSort(),
                            onClick: o.column.getToggleSortingHandler(),
                            children: se(o.column.columnDef.header, o.getContext())
                          }
                        ) }),
                        y && o.column.getCanResize() ? /* @__PURE__ */ e(
                          f,
                          {
                            onDoubleClick: () => o.column.resetSize(),
                            onMouseDown: o.getResizeHandler(),
                            onTouchStart: o.getResizeHandler(),
                            sx: {
                              position: "absolute",
                              right: -4,
                              top: 0,
                              bottom: 0,
                              width: 8,
                              cursor: "col-resize",
                              userSelect: "none",
                              touchAction: "none",
                              "&:hover:after": {
                                opacity: 1
                              },
                              "&:after": {
                                content: '""',
                                position: "absolute",
                                top: 6,
                                bottom: 6,
                                left: "50%",
                                width: 2,
                                transform: "translateX(-50%)",
                                borderRadius: 2,
                                bgcolor: "primary.main",
                                opacity: o.column.getIsResizing() ? 1 : 0
                              }
                            }
                          }
                        ) : null
                      ] })
                    },
                    o.id
                  ))
                ] }, n.id)) }),
                /* @__PURE__ */ e(
                  Pi,
                  {
                    table: F,
                    rows: Xt,
                    totalRowCount: N.length,
                    topSpacerHeight: Jt,
                    bottomSpacerHeight: Zt,
                    columnCount: Kt,
                    loading: Ae,
                    error: et,
                    emptyText: s,
                    errorText: k,
                    rowActions: te,
                    enableRowSelection: E,
                    renderExpandedContent: he,
                    expandedRowIds: fe,
                    onToggleExpandedRow: ot,
                    getColumnPinStyles: Fe,
                    getColumnSizeStyles: pt
                  }
                )
              ] })
            ]
          }
        ) : /* @__PURE__ */ d(f, { sx: { p: 2, bgcolor: "grey.50", minHeight: Ae ? 300 : "auto", position: "relative" }, children: [
          De ? /* @__PURE__ */ e(
            ut,
            {
              sx: {
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 2
              }
            }
          ) : null,
          Ae ? /* @__PURE__ */ e(we, { container: !0, spacing: 2, children: Array.from({ length: 6 }).map((n, o) => /* @__PURE__ */ e(we, { size: { xs: 12, sm: 6, md: 4 }, children: /* @__PURE__ */ e(bt, { sx: { p: 2.5, borderRadius: "16px", border: "1px solid", borderColor: "divider" }, children: /* @__PURE__ */ d(j, { spacing: 2, children: [
            /* @__PURE__ */ d(j, { direction: "row", sx: { justifyContent: "space-between", alignItems: "center" }, children: [
              /* @__PURE__ */ e($, { width: "40%", height: 24 }),
              /* @__PURE__ */ e($, { width: 24, height: 24, variant: "circular" })
            ] }),
            /* @__PURE__ */ e(Me, {}),
            /* @__PURE__ */ d(j, { spacing: 1.5, children: [
              /* @__PURE__ */ d(f, { children: [
                /* @__PURE__ */ e($, { width: "30%", height: 14, sx: { mb: 0.5 } }),
                /* @__PURE__ */ e($, { width: "70%", height: 20 })
              ] }),
              /* @__PURE__ */ d(f, { children: [
                /* @__PURE__ */ e($, { width: "20%", height: 14, sx: { mb: 0.5 } }),
                /* @__PURE__ */ e($, { width: "60%", height: 20 })
              ] }),
              /* @__PURE__ */ d(f, { children: [
                /* @__PURE__ */ e($, { width: "40%", height: 14, sx: { mb: 0.5 } }),
                /* @__PURE__ */ e($, { width: "80%", height: 20 })
              ] })
            ] })
          ] }) }) }, o)) }) : et ? /* @__PURE__ */ e(Dt, { severity: "error", icon: /* @__PURE__ */ e(_t, {}), children: k }) : N.length ? /* @__PURE__ */ e(we, { container: !0, spacing: 2, sx: { opacity: De ? 0.72 : 1, transition: "opacity 0.2s ease" }, children: N.map((n) => {
            const o = n.getVisibleCells(), x = o.find((_) => _.column.id !== "__actions__" && _.column.id !== "select"), R = o.filter((_) => _.column.id !== "__actions__" && _.column.id !== "select" && _ !== x);
            return /* @__PURE__ */ e(we, { size: { xs: 12, sm: 6, md: 4 }, children: /* @__PURE__ */ d(
              bt,
              {
                sx: {
                  p: 2.5,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "16px",
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.02)",
                  transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out, border-color 0.2s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 24px rgba(0, 0, 0, 0.06)",
                    borderColor: "primary.light"
                  }
                },
                children: [
                  /* @__PURE__ */ d(j, { direction: "row", sx: { alignItems: "center", justifyContent: "space-between", mb: 1.5 }, children: [
                    /* @__PURE__ */ d(j, { direction: "row", sx: { alignItems: "center", minWidth: 0, flex: 1, gap: 1 }, children: [
                      E ? /* @__PURE__ */ e(
                        Ue,
                        {
                          size: "small",
                          checked: n.getIsSelected(),
                          disabled: !n.getCanSelect(),
                          onChange: n.getToggleSelectedHandler(),
                          sx: { p: 0 }
                        }
                      ) : null,
                      x ? /* @__PURE__ */ e(f, { sx: { minWidth: 0, flex: 1 }, children: /* @__PURE__ */ d(j, { direction: "row", spacing: 0.5, sx: { alignItems: "center" }, children: [
                        he ? /* @__PURE__ */ e(
                          f,
                          {
                            component: "button",
                            type: "button",
                            onClick: () => ot(n.id),
                            sx: {
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: 28,
                              height: 28,
                              border: 0,
                              borderRadius: 1,
                              bgcolor: "transparent",
                              color: "text.secondary",
                              cursor: "pointer",
                              p: 0
                            },
                            children: fe.includes(n.id) ? /* @__PURE__ */ e(vt, { fontSize: "small" }) : /* @__PURE__ */ e(It, { fontSize: "small" })
                          }
                        ) : null,
                        /* @__PURE__ */ e(f, { sx: { minWidth: 0, flex: 1 }, children: se(x.column.columnDef.cell, x.getContext()) })
                      ] }) }) : /* @__PURE__ */ e(W, { variant: "body2", sx: { fontWeight: 600 }, children: "-" })
                    ] }),
                    te ? /* @__PURE__ */ e(f, { sx: { flexShrink: 0 }, children: /* @__PURE__ */ e(Rt, { row: n, actions: te(n) }) }) : null
                  ] }),
                  /* @__PURE__ */ e(Me, { sx: { mb: 2 } }),
                  /* @__PURE__ */ e(j, { spacing: 1.75, sx: { flex: 1 }, children: R.map((_) => {
                    const I = F.getLeafHeaders().find((X) => X.column.id === _.column.id);
                    return /* @__PURE__ */ d(f, { sx: { display: "flex", flexDirection: "column", gap: 0.5 }, children: [
                      /* @__PURE__ */ e(
                        W,
                        {
                          variant: "caption",
                          sx: {
                            color: "text.secondary",
                            fontWeight: 600,
                            textTransform: "uppercase",
                            fontSize: "10px",
                            letterSpacing: "0.8px"
                          },
                          children: I ? se(I.column.columnDef.header, I.getContext()) : _.column.columnDef.header
                        }
                      ),
                      /* @__PURE__ */ e(f, { sx: { color: "text.primary", fontSize: "13.5px", fontWeight: 500 }, children: se(_.column.columnDef.cell, _.getContext()) })
                    ] }, _.id);
                  }) }),
                  he && fe.includes(n.id) ? /* @__PURE__ */ d(Be, { children: [
                    /* @__PURE__ */ e(Me, { sx: { my: 2 } }),
                    /* @__PURE__ */ e(f, { children: he(n) })
                  ] }) : null
                ]
              }
            ) }, n.id);
          }) }) : /* @__PURE__ */ d(f, { sx: { py: 8, display: "flex", flexDirection: "column", alignItems: "center", gap: 1, color: "text.secondary" }, children: [
            /* @__PURE__ */ e(kt, {}),
            /* @__PURE__ */ e(W, { variant: "body2", children: s })
          ] })
        ] }),
        /* @__PURE__ */ e(Di, { query: D, rowCount: tt, onQueryChange: xe })
      ]
    }
  );
}, zn = (t) => {
  const i = new URLSearchParams();
  return i.set("page", String(t.page)), i.set("limit", String(t.limit)), t.sort?.field && i.set("sort", t.sort.direction === "desc" ? `-${t.sort.field}` : t.sort.field), Object.entries(t.filters).forEach(([a, r]) => {
    if (!(r == null || r === "")) {
      if (Array.isArray(r)) {
        r.forEach((c) => {
          c !== "" && i.append(`filters[${a}][]`, String(c));
        });
        return;
      }
      if (typeof r == "object") {
        r.from && i.set(`filters[${a}][from]`, r.from), r.to && i.set(`filters[${a}][to]`, r.to);
        return;
      }
      i.set(`filters[${a}]`, String(r));
    }
  }), i;
};
export {
  wn as ArtsDataTable,
  ki as ArtsTruncatedText,
  zn as buildArtsTableSearchParams,
  Wi as exportTableToCsv,
  Yi as exportTableToPdf
};
