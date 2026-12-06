import * as React from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

// The site's prose and API tables: its own sizes and colors, which @brianhung/docs-ui's differ from.

export function P({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "text-[15px] leading-7 text-muted-foreground [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/25 [&_a]:underline-offset-[5px] [&_a]:transition-colors [&_a:hover]:decoration-foreground [&_a:has(>code)]:underline-offset-[7px]",
        className,
      )}
    >
      {children}
    </p>
  );
}

// Breaks only between the words of a code span, never inside an identifier or after its hyphens
const words = (text: string) =>
  text.split(/( +)/).map((w, i) =>
    i % 2 ? (
      w
    ) : (
      <span key={i} className="whitespace-nowrap">
        {w}
      </span>
    ),
  );

export function C({ children, className }: { children: React.ReactNode; className?: string }) {
  return <code className={cn("rounded-md bg-muted px-1.5 py-0.5 font-mono text-[13px] text-foreground [overflow-wrap:normal] [box-decoration-break:clone]", className)}>{typeof children === "string" ? words(children) : children}</code>;
}

// Prose with `code` spans, as the API tables write their descriptions
export function Inline({ text, codeClassName }: { text: string; codeClassName?: string }) {
  return text.split(/`([^`]+)`/).map((part, i) =>
    i % 2 ? (
      <C key={i} className={codeClassName}>
        {part}
      </C>
    ) : (
      part
    ),
  );
}

export type PropRow = { name: string; type: string; default?: string; description?: string };

function TableShell({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <Table className="max-sm:block max-sm:[&_tbody]:block max-sm:[&_td]:block max-sm:[&_td]:py-1 max-sm:[&_td:first-child]:pt-3 max-sm:[&_td:last-child]:pb-3 max-sm:[&_tr]:block">
        <TableHeader className="bg-muted/50 max-sm:hidden">
          <TableRow className="hover:bg-transparent">
            {head.map((h) => (
              <TableHead key={h} className="h-10 px-4 text-[13px] whitespace-nowrap text-muted-foreground max-sm:px-3">
                {h}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>{children}</TableBody>
      </Table>
    </div>
  );
}

const nameCell = "px-4 max-sm:px-3 py-3 align-top font-mono text-[13px] leading-5 text-foreground sm:whitespace-nowrap max-sm:whitespace-normal max-sm:[overflow-wrap:anywhere]";
const typeCell = "px-4 max-sm:px-3 py-3 align-top font-mono text-[12.5px] leading-5 whitespace-normal text-[color:var(--type)]";
const textCell = "px-4 py-3 align-top text-[13px] leading-5 whitespace-normal text-muted-foreground max-sm:px-3";
const tableCode = "bg-transparent px-0 py-0 text-[12.5px]";
const descriptionCode = "px-1 py-px text-[12.5px]";
const defaultCode = `${tableCode} whitespace-nowrap`;

// A description spans the row below its prop on wider screens, and stacks under the name on phones
export function PropsTable({ rows }: { rows: PropRow[] }) {
  const description = (text: string, className: string) => (
    <div className={cn("font-sans text-[13px] leading-6 font-normal whitespace-normal text-muted-foreground", className)}>
      <Inline text={text} codeClassName={descriptionCode} />
    </div>
  );
  return (
    <TableShell head={["Prop", "Type", "Default"]}>
      {rows.map((r) => (
        <React.Fragment key={r.name}>
          <TableRow className={cn("hover:bg-transparent", r.description && "sm:border-b-0")}>
            <TableCell className={nameCell}>
              {r.name}
              {r.description ? description(r.description, "mt-1 sm:hidden") : null}
            </TableCell>
            <TableCell className={typeCell}>{words(r.type)}</TableCell>
            <TableCell className={cn(textCell, "min-w-28", !r.default && "max-sm:!hidden", "max-sm:before:content-['Default:_']")}>{r.default ? <Inline text={r.default} codeClassName={defaultCode} /> : "—"}</TableCell>
          </TableRow>
          {r.description ? (
            <TableRow className="hover:bg-transparent max-sm:!hidden">
              <TableCell colSpan={3} className="px-4 pt-0 pb-3">
                {description(r.description, "max-w-2xl")}
              </TableCell>
            </TableRow>
          ) : null}
        </React.Fragment>
      ))}
    </TableShell>
  );
}

// The first column is code, a type column is code, and every other cell is prose with `code` spans
export function AttrTable({ head, rows, type = false }: { head: string[]; rows: string[][]; type?: boolean }) {
  return (
    <TableShell head={head}>
      {rows.map((r, i) => (
        <TableRow key={i} className="hover:bg-transparent">
          {r.map((cell, j) => (
            <TableCell key={j} className={j === 0 ? nameCell : type && j === 1 ? typeCell : cn(textCell, j === 1 && "min-w-28")}>
              {j === 0 ? cell : type && j === 1 ? words(cell) : <Inline text={cell} codeClassName={j === 1 ? tableCode : descriptionCode} />}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableShell>
  );
}

export function DefList({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="divide-y divide-border rounded-xl border border-border">
      {rows.map(([term, description]) => (
        <div key={term} className="flex flex-col gap-1.5 px-4 py-3">
          <dt className="font-mono text-[13px] [overflow-wrap:anywhere] text-foreground">{term}</dt>
          <dd className="text-[13px] leading-6 text-muted-foreground">
            <Inline text={description} codeClassName={descriptionCode} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
