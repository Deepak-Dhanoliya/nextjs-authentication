import React from "react";

const user = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <div>user analytic {id}</div>;
};

export default user;
