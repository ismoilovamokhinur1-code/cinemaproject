import React from "react";

export const Table = () => {


  return (
    <>
      <div className="container">
        <div className="mt-20 relative right-4">
          <h2 className="text-white text-4xl font-semibold">
            Compare our plans and find the right one for you
          </h2>
          <p className="text-[#999999] mt-6">
            StreamVibe offers three different plans to fit your needs: Basic,
            Standard, and Premium. Compare the features of each plan and choose
            the one that's right for you.
          </p>
        </div>

        <div className="mt-12 relative right-4">
             <table className="table-fixed min-w-full">
        <thead>
          <tr className="w-[399px] bg-[#141414] border border-[#262626]">
            <th className="text-[#999999] relative right-[96px] p-4">Features</th>
            <th className="text-[#999999] relative right-[110px] p-4">Basic</th>
            <th className="text-[#999999] relative right-[100px] p-4">Standard</th>
            <th className="text-[#999999] relative right-[110px] p-4">Premium</th>

          </tr>
        </thead>



        <tbody>
          <tr className="border border-[#262626]">
            <td className="w-1/4 text-[#999999] p-4">Price</td>
            <td className="w-1/4 text-[#999999] p-4">$9.99/Month</td>
            <td className="w-1/4 text-[#999999] p-4">$12.99/Month</td>
            <td className="w-1/4 text-[#999999] p-4">$14.99/Month</td>

          </tr>
          <tr className="border border-[#262626]">
            <td className="w-1/4 text-[#999999] p-4">Content</td>
            <td className="w-1/4 text-[#999999] p-4">Access to a wide selection of movies and shows, including some new releases.</td>
            <td className="w-1/4 text-[#999999] p-4">Access to a wider selection of movies and shows, including most new releases and exclusive content</td>
            <td className="w-1/4 text-[#999999] p-4">Access to a widest selection of movies and shows, including all new releases and Offline Viewing</td>

          </tr>
          <tr className="border border-[#262626]">
            <td className="w-1/4 text-[#999999] p-4">Devices</td>
            <td className="w-1/4 text-[#999999] p-4">Watch on one device simultaneously</td>
            <td className="w-1/4 text-[#999999] p-4">Watch on Two device simultaneously</td>
            <td className="w-1/4 text-[#999999] p-4">Watch on Four device simultaneously</td>

          </tr>
          <tr className="border border-[#262626]">
            <td className="w-1/4 text-[#999999] p-4">Free Trail</td>
            <td className="w-1/4 text-[#999999] p-4">7 Days</td>
            <td className="w-1/4 text-[#999999] p-4">7 Days</td>
            <td className="w-1/4 text-[#999999] p-4">7 Days</td>

          </tr>

          <tr className="border border-[#262626]">
            <td className="w-1/4 text-[#999999] p-4">Cancel Anytime</td>
            <td className="w-1/4 text-[#999999] p-4">Yes</td>
            <td className="w-1/4 text-[#999999] p-4">Yes</td>
            <td className="w-1/4 text-[#999999] p-4">Yes</td>

          </tr>

          <tr className="border border-[#262626]">
            <td className="w-1/4 text-[#999999] p-4">HDR</td>
            <td className="w-1/4 text-[#999999] p-4">No</td>
            <td className="w-1/4 text-[#999999] p-4">No</td>
            <td className="w-1/4 text-[#999999] p-4">No</td>

          </tr>

           <tr className="border border-[#262626]">
            <td className="w-1/4 text-[#999999] p-4">Dolby Atmos</td>
            <td className="w-1/4 text-[#999999] p-4">No</td>
            <td className="w-1/4 text-[#999999] p-4">Yes</td>
            <td className="w-1/4 text-[#999999] p-4">Yes</td>

          </tr>


           <tr className="border border-[#262626]">
            <td className="w-1/4 text-[#999999] p-4">Ad - Free</td>
            <td className="w-1/4 text-[#999999] p-4">No</td>
            <td className="w-1/4 text-[#999999] p-4">Yes</td>
            <td className="w-1/4 text-[#999999] p-4">Yes</td>

          </tr>

           <tr className="border border-[#262626]">
            <td className="w-1/4 text-[#999999] p-4">Offline Viewing</td>
            <td className="w-1/4 text-[#999999] p-4">No</td>
            <td className="w-1/4 text-[#999999] p-4">Yes, for select titles.</td>
            <td className="w-1/4 text-[#999999] p-4">Yes, for all titles.</td>

          </tr>

                 <tr className="border border-[#262626]">
            <td className="w-1/4 text-[#999999] p-4">Family Sharing</td>
            <td className="w-1/4 text-[#999999] p-4">No</td>
            <td className="w-1/4 text-[#999999] p-4">Yes, up to 5 family members.</td>
            <td className="w-1/4 text-[#999999] p-4">Yes, up to 6 family members.</td>

          </tr>

        </tbody>
      </table>
        </div>
      </div>
    </>
  );
};
