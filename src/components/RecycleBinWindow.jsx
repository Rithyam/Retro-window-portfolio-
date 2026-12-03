import React, { useState } from "react";

const TRASH_ITEMS = [
  { name: "old_portfolio_v1.html", type: "HTML Document", size: "14 KB" },
  { name: "unindexed_query.sql", type: "SQL Script", size: "4 KB" },
  { name: "todo_fix_later.txt", type: "Text Document", size: "2 KB" },
  { name: "node_modules_backup.zip", type: "Compressed Folder", size: "412 MB" },
];

export function RecycleBinWindow() {
  const [items, setItems] = useState(TRASH_ITEMS);

  return (
    <div className="xp-recycle-body">
      <div className="xp-toolbar-strip">
        <button
          type="button"
          className="xp-btn"
          onClick={() => setItems([])}
          disabled={items.length === 0}
        >
          Empty Recycle Bin
        </button>
        {items.length === 0 && (
          <button
            type="button"
            className="xp-btn"
            onClick={() => setItems(TRASH_ITEMS)}
          >
            Restore Items
          </button>
        )}
      </div>

      <div className="xp-listview">
        <div className="xp-listview-header">
          <span>Name</span>
          <span>Type</span>
          <span>Size</span>
        </div>
        {items.length === 0 ? (
          <div className="xp-listview-empty">Recycle Bin is empty.</div>
        ) : (
          items.map((item) => (
            <div className="xp-listview-row" key={item.name}>
              <span className="xp-file-name">{item.name}</span>
              <span>{item.type}</span>
              <span>{item.size}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
