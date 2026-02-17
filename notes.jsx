/*
* Components
? React components are entirely made out of components
? Building blocks of user interfaces in react
* A component is a piece of UI that has its own data, logic, and appearance
? We build complex UIs by building multiple components and combining them
*Components can be reused, nested inside each other, and pass data between them

!There are Parent and Child Relationships between components
 */

/*
*Creating Components
! Component name must start with Uppercase character 
! Component must return some markup - usually in JSX
! Components can only return 1 ELEMENT! NOT MORE!

? remember to : export default function or export
*/

export default function BasicComponent() {
  return (
    <>
      <h2 className="text-white">This is a h2 element</h2>
    </>
  );
}
