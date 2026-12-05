// scripts/logs.mjs が recorded/ep22 から作る。手で直さない。
export const LOGS = {
  "both": [
    [
      "$ find src -type f | sort",
      "src/front_of_house.rs",
      "src/front_of_house/hosting.rs",
      "src/front_of_house/mod.rs",
      "src/lib.rs"
    ],
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "error[E0761]: file for module `front_of_house` found at both \"src/front_of_house.rs\" and \"src/front_of_house/mod.rs\"",
      " --> src/lib.rs:1:1",
      "  |",
      "1 | mod front_of_house;",
      "  | ^^^^^^^^^^^^^^^^^^^",
      "  |",
      "  = help: delete or rename one of them to remove the ambiguity",
      "For more information about this error, try `rustc --explain E0761`.",
      "error: could not compile `restaurant` (lib) due to 1 previous error"
    ]
  ],
  "hosting": [
    [
      "$ find src -type f | sort",
      "src/front_of_house.rs",
      "src/front_of_house/hosting.rs",
      "src/lib.rs"
    ],
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s"
    ]
  ],
  "l721": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "error[E0583]: file not found for module `front_of_house`",
      " --> src/lib.rs:1:1",
      "  |",
      "1 | mod front_of_house;",
      "  | ^^^^^^^^^^^^^^^^^^^",
      "  |",
      "  = help: to create the module `front_of_house`, create file \"src/front_of_house.rs\" or \"src/front_of_house/mod.rs\"",
      "  = note: if there is a `mod front_of_house` elsewhere in the crate already, import it with `use crate::...` instead",
      "For more information about this error, try `rustc --explain E0583`.",
      "error: could not compile `restaurant` (lib) due to 1 previous error"
    ]
  ],
  "l722": [
    [
      "$ find src -type f | sort",
      "src/front_of_house.rs",
      "src/lib.rs"
    ],
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s"
    ]
  ],
  "modrs": [
    [
      "$ find src -type f | sort",
      "src/front_of_house/hosting.rs",
      "src/front_of_house/mod.rs",
      "src/lib.rs"
    ],
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s"
    ]
  ],
  "wrong": [
    [
      "$ find src -type f | sort",
      "src/front_of_house.rs",
      "src/hosting.rs",
      "src/lib.rs"
    ],
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "error[E0583]: file not found for module `hosting`",
      " --> src/front_of_house.rs:1:1",
      "  |",
      "1 | pub mod hosting;",
      "  | ^^^^^^^^^^^^^^^^",
      "  |",
      "  = help: to create the module `hosting`, create file \"src/front_of_house/hosting.rs\" or \"src/front_of_house/hosting/mod.rs\"",
      "  = note: if there is a `mod hosting` elsewhere in the crate already, import it with `use crate::...` instead",
      "For more information about this error, try `rustc --explain E0583`.",
      "error: could not compile `restaurant` (lib) due to 1 previous error"
    ]
  ]
} as const;
