import { forwardRef } from 'react';
import type { HTMLAttributes, ThHTMLAttributes, TdHTMLAttributes } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';

interface TableProps extends HTMLAttributes<HTMLTableElement> {}
interface TableHeadProps extends HTMLAttributes<HTMLTableSectionElement> {}
interface TableBodyProps extends HTMLAttributes<HTMLTableSectionElement> {}
interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  hoverable?: boolean;
  selected?: boolean;
}
interface TableHeaderProps extends ThHTMLAttributes<HTMLTableCellElement> {
  sortable?: boolean;
  sorted?: 'asc' | 'desc' | false;
  onSort?: () => void;
}
interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {}

const Table = forwardRef<HTMLTableElement, TableProps>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <div className="overflow-x-auto">
        <table
          ref={ref}
          className={`min-w-full divide-y divide-gray-200 ${className}`}
          {...props}
        >
          {children}
        </table>
      </div>
    );
  }
);
Table.displayName = 'Table';

const TableHead = forwardRef<HTMLTableSectionElement, TableHeadProps>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <thead ref={ref} className={`bg-gray-50 ${className}`} {...props}>
        {children}
      </thead>
    );
  }
);
TableHead.displayName = 'TableHead';

const TableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <tbody
        ref={ref}
        className={`bg-white divide-y divide-gray-200 ${className}`}
        {...props}
      >
        {children}
      </tbody>
    );
  }
);
TableBody.displayName = 'TableBody';

const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ hoverable = true, selected = false, className = '', children, ...props }, ref) => {
    return (
      <tr
        ref={ref}
        className={`
          ${hoverable ? 'hover:bg-gray-50' : ''}
          ${selected ? 'bg-primary-50' : ''}
          ${className}
        `}
        {...props}
      >
        {children}
      </tr>
    );
  }
);
TableRow.displayName = 'TableRow';

const TableHeader = forwardRef<HTMLTableCellElement, TableHeaderProps>(
  ({ sortable = false, sorted = false, onSort, className = '', children, ...props }, ref) => {
    const SortIcon = sorted === 'asc' ? ChevronUp : sorted === 'desc' ? ChevronDown : ChevronsUpDown;

    return (
      <th
        ref={ref}
        className={`
          px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider
          ${sortable ? 'cursor-pointer select-none hover:bg-gray-100' : ''}
          ${className}
        `}
        onClick={sortable ? onSort : undefined}
        {...props}
      >
        <div className="flex items-center space-x-1">
          <span>{children}</span>
          {sortable && (
            <SortIcon
              className={`w-4 h-4 ${sorted ? 'text-primary-600' : 'text-gray-400'}`}
            />
          )}
        </div>
      </th>
    );
  }
);
TableHeader.displayName = 'TableHeader';

const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <td
        ref={ref}
        className={`px-4 py-3 whitespace-nowrap text-sm text-gray-900 ${className}`}
        {...props}
      >
        {children}
      </td>
    );
  }
);
TableCell.displayName = 'TableCell';

export { Table, TableHead, TableBody, TableRow, TableHeader, TableCell };
export default Table;
