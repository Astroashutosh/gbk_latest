import React, { useEffect, useRef, useState } from "react";
import Tree from "react-d3-tree";
 
export default function Genealogy() {
  const containerRef = useRef(null);
 
  const [translate, setTranslate] = useState(null);
  const [currentTree, setCurrentTree] = useState(null);
  const [zoom, setZoom] = useState(0.9);
  const [searchId, setSearchId] = useState("");
 
  /* ================= MASTER DATA ================= */
  const masterTree = {
    name: "NP123456",
    attributes: {
      fullName: "John last",
      status: "active",
      avatar: "https://i.pravatar.cc/100?img=12",
    },
    children: [
      {
        name: "11",
        attributes: {
          fullName: "leader leader",
          status: "active",
          avatar: "https://i.pravatar.cc/100?img=32",
        },
        children: [
          {
            name: "21",
            attributes: {
              fullName: "Left Member",
              status: "inactive",
              avatar: "https://i.pravatar.cc/100?img=45",
            },
          },
          {
            name: "No User",
            attributes: { status: "empty" },
          },
        ],
      },
      {
        name: "12",
        attributes: {
          fullName: "Right Leader",
          status: "active",
          avatar: "https://i.pravatar.cc/100?img=21",
        },
        children: [
          {
            name: "No User",
            attributes: { status: "empty" },
          },
          {
            name: "No User",
            attributes: { status: "empty" },
          },
        ],
      },
    ],
  };
 
  /* ================= CENTER TREE ================= */
  useEffect(() => {
    if (!containerRef.current) return;
    const { width } = containerRef.current.getBoundingClientRect();
    setTranslate({ x: width / 2, y: 90 });
    setCurrentTree(masterTree);
  }, []);
 
  /* ================= FIND SUBTREE ================= */
  const findSubTree = (node, id) => {
    if (!node) return null;
    if (node.name === id) return node;
    if (node.children) {
      for (let child of node.children) {
        const found = findSubTree(child, id);
        if (found) return found;
      }
    }
    return null;
  };
 
  /* ================= NODE CLICK ================= */
  const handleNodeClick = (nodeDatum) => {
    if (nodeDatum.attributes?.status === "empty") return;
    const subTree = findSubTree(masterTree, nodeDatum.name);
    if (subTree) setCurrentTree(subTree);
  };
 
  /* ================= SEARCH ================= */
  const handleSearch = () => {
    if (!searchId) return;
    const found = findSubTree(masterTree, searchId);
    if (found) setCurrentTree(found);
    else alert("User not found");
  };
 
  /* ================= CUSTOM NODE ================= */
  const renderNode = ({ nodeDatum }) => {
    const isEmpty = nodeDatum.attributes?.status === "empty";
    const status = nodeDatum.attributes?.status;
 
    return (
      <g onClick={() => handleNodeClick(nodeDatum)}>
        <foreignObject width="180" height="120" x="-90" y="-60">
          <div
            className={`w-[180px] h-[120px] bg-white rounded-xl shadow-md flex flex-col items-center justify-center cursor-pointer
              ${isEmpty ? "border-2 border-red-500" : "border border-gray-200"}`}
          >
            {/* Avatar */}
            <div className="relative">
              <img
                src={
                  isEmpty
                    ? "https://cdn-icons-png.flaticon.com/512/565/565547.png"
                    : nodeDatum.attributes.avatar
                }
                className="w-11 h-11 rounded-full"
                alt=""
              />
 
              {!isEmpty && (
                <span
                  className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white
                    ${status === "active" ? "bg-green-500" : "bg-red-500"}`}
                />
              )}
            </div>
 
            <div className="text-sm font-semibold mt-1">
              {nodeDatum.name}
            </div>
 
            {!isEmpty && (
              <div className="text-xs text-gray-500">
                {nodeDatum.attributes.fullName}
              </div>
            )}
 
            {isEmpty && (
              <div className="text-xs text-red-500">
                No User
              </div>
            )}
          </div>
        </foreignObject>
      </g>
    );
  };
 
  return (
    <div className="bg-gray-100 p-4 rounded-xl">
      {/* ================= SEARCH BAR ================= */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter UserId"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          className="px-4 py-2 border !border-gray-300 !rounded-lg !focus:outline-none !focus:ring-2 !focus:ring-blue-500"
        />
 
        <button
          onClick={handleSearch}
          className="px-6 py-2 !bg-blue-700 !text-white !rounded-lg !hover:bg-blue-800"
        >
          Search
        </button>
 
        <button
          onClick={() => setCurrentTree(masterTree)}
          className="px-4 py-2 !bg-gray-700 !text-white !rounded-lg !hover:bg-gray-800"
        >
          Back to Root
        </button>
 
        <button
          onClick={() => setZoom((z) => z + 0.1)}
          className="px-3 py-2 !bg-white !border rounded-lg"
        >
          +
        </button>
 
        <button
          onClick={() => setZoom((z) => Math.max(0.4, z - 0.1))}
          className="px-3 py-2 bg-white border rounded-lg"
        >
          -
        </button>
      </div>
 
      {/* ================= TREE ================= */}
      <div
        ref={containerRef}
        className="w-full h-[80vh] bg-white rounded-xl shadow-inner"
      >
        {currentTree && translate && (
          <Tree
            data={currentTree}
            translate={translate}
            zoom={zoom}
            orientation="vertical"
            pathFunc="elbow"
            collapsible={false}
            separation={{ siblings: 1.8, nonSiblings: 2 }}
            renderCustomNodeElement={renderNode}
          />
        )}
      </div>
    </div>
  );
}
 
 